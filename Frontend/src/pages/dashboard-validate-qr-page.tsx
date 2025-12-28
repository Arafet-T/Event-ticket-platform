import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import {
  TicketValidationMethod,
  TicketValidationStatus,
} from "@/domain/domain";
import { AlertCircle, Check, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { validateTicket } from "@/lib/api";
import { useAuth } from "react-oidc-context";

const DashboardValidateQrPage: React.FC = () => {
  const { isLoading, user } = useAuth();
  const [isManual, setIsManual] = useState(false);
  const [data, setData] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [validationStatus, setValidationStatus] = useState<
    TicketValidationStatus | undefined
  >();

  const handleReset = () => {
    setIsManual(false);
    setData(undefined);
    setError(undefined);
    setValidationStatus(undefined);
  };

  const handleError = (err: unknown) => {
    if (err instanceof Error) {
      setError(err.message);
    } else if (typeof err === "string") {
      setError(err);
    } else {
      setError("Une erreur inconnue s'est produite");
    }
  };

  const handleValidate = async (id: string, method: TicketValidationMethod) => {
    if (!user?.access_token) {
      return;
    }
    try {
      const response = await validateTicket(user.access_token, {
        id,
        method,
      });
      setValidationStatus(response.status);
    } catch (err) {
      handleError(err);
    }
  };

  if (isLoading || !user?.access_token) {
    <p>Chargement...</p>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex justify-center items-center">
      <div
        className="border border-border max-w-sm
w-full p-4"
      >
        {error && (
          <div className="min-h-screen bg-background text-foreground">
            <Alert variant="destructive" className="bg-destructive/10 border-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erreur</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}
        {/* Scanner Viewport */}
        <div className="rounded-lg overflow-hidden mx-auto mb-8 relative">
          <Scanner
            key={`scanner-${data}-${validationStatus}`}
            onScan={(result) => {
              if (result) {
                const qrCodeId = result[0].rawValue;
                setData(qrCodeId);
                handleValidate(qrCodeId, TicketValidationMethod.QR_SCAN);
              }
            }}
            onError={handleError}
          />

          {validationStatus && (
            <div className="absolute inset-0 flex items-center justify-center">
              {validationStatus === TicketValidationStatus.VALID ? (
                <div className="bg-green-500 rounded-full p-4">
                  <Check className="w-20 h-20" />
                </div>
              ) : (
                <div className="bg-red-500 rounded-full p-4">
                  <X className="w-20 h-20" />
                </div>
              )}
            </div>
          )}
        </div>

        {isManual ? (
          <div className="pb-8">
            <Input
              className="w-full text-foreground text-lg mb-8"
              onChange={(e) => setData(e.target.value)}
            />
            <Button
              className="bg-primary w-full h-[80px] hover:bg-primary/90"
              onClick={() =>
                handleValidate(data || "", TicketValidationMethod.MANUAL)
              }
            >
              Soumettre
            </Button>
          </div>
        ) : (
          <div>
            <div className="border-border border-2 h-12 rounded-md font-mono flex justify-center items-center">
              <span>{data || "Scanner pour le résultat"}</span>
            </div>
            <Button
              className="bg-secondary hover:bg-secondary/80 border-border border-2 w-full h-[80px] text-xl my-8 text-secondary-foreground"
              onClick={() => setIsManual(true)}
            >
              Manuel
            </Button>
          </div>
        )}

        <Button
          className="bg-muted hover:bg-muted/80 w-full h-[80px] text-xl my-8 text-foreground"
          onClick={handleReset}
        >
          Réinitialiser
        </Button>
      </div>
    </div>
  );
};

export default DashboardValidateQrPage;

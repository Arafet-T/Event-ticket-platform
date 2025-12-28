import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { purchaseTicket } from "@/lib/api";
import { CheckCircle, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate, useParams } from "react-router";

const PurchaseTicketPage: React.FC = () => {
  const { eventId, ticketTypeId } = useParams();
  const { isLoading, user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | undefined>();
  const [isPurchaseSuccess, setIsPurchaseASuccess] = useState(false);

  useEffect(() => {
    if (!isPurchaseSuccess) {
      return;
    }
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [isPurchaseSuccess]);

  const handlePurchase = async () => {
    if (isLoading || !user?.access_token || !eventId || !ticketTypeId) {
      return;
    }
    try {
      await purchaseTicket(user.access_token, eventId, ticketTypeId);
      setIsPurchaseASuccess(true);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else if (typeof err === "string") {
        setError(err);
      } else {
        setError("Une erreur inconnue s'est produite");
      }
    }
  };

  if (isPurchaseSuccess) {
    return (
      <div className="bg-background min-h-screen text-foreground flex items-center">
        <div className="max-w-md mx-auto p-8 text-center">
          <div className="bg-card p-8 rounded-lg border border-border shadow-sm text-card-foreground">
            <div className="space-y-2">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold text-green-600">Merci !</h2>
              <p className="text-muted-foreground">
                Votre achat de billet a été effectué avec succès.
              </p>
              <p className="text-muted-foreground text-sm">
                Redirection vers la page d'accueil dans quelques secondes...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="max-w-md mx-auto py-20">
        <div className="bg-card border-border shadow-sm border rounded-lg space-y-4 p-6">
          {error && (
            <div className="border border-destructive/50 rounded-lg p-4 bg-destructive/10">
              <div className="text-destructive text-sm">
                <strong>Erreur :</strong> {error}
              </div>
            </div>
          )}

          {/* Credit Card Number */}
          <div className="space-y-2">
            <Label className="text-muted-foreground">Numéro de carte de crédit</Label>
            <div className="relative">
              <Input
                type="text"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="bg-input text-foreground pl-10"
              />
              <CreditCard className="absolute h-4 w-4 text-muted-foreground top-2.5 left-3" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground">Nom du titulaire de la carte</Label>
            <div className="relative">
              <Input
                type="text"
                placeholder="ex: Ali Ben Ali"
                className="bg-input text-foreground pl-10"
              />
              <CreditCard className="absolute h-4 w-4 text-muted-foreground top-2.5 left-3" />
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              className="bg-primary hover:bg-primary/90 cursor-pointer"
              onClick={handlePurchase}
            >
              Acheter un billet
            </Button>
          </div>

          <div className="text-muted-foreground text-xs flex items-center justify-center">
            Ceci est une page fictive, aucun détail de paiement ne doit être saisi.
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseTicketPage;

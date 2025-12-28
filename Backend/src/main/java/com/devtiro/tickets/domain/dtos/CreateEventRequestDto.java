package com.devtiro.tickets.domain.dtos;

import com.devtiro.tickets.domain.entities.EventStatusEnum;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateEventRequestDto {

  @NotBlank(message = "Le nom de l'événement est requis.")
  private String name;

  private LocalDateTime start;

  private LocalDateTime end;

  @NotBlank(message = "Les informations sur le lieu sont requises.")
  private String venue;

  private LocalDateTime salesStart;

  private LocalDateTime salesEnd;

  @NotNull(message = "Le statut de l'événement doit être fourni.")
  private EventStatusEnum status;

  @NotEmpty(message = "Au moins un type de billet est requis.")
  @Valid
  private List<CreateTicketTypeRequestDto> ticketTypes;
}

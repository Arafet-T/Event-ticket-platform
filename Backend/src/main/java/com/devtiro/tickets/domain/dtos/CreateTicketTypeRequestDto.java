package com.devtiro.tickets.domain.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateTicketTypeRequestDto {

  @NotBlank(message = "Le nom du type de billet est requis.")
  private String name;

  @NotNull(message = "Le prix est requis")
  @PositiveOrZero(message = "Le prix doit être 0 ou supérieur.")
  private Double price;

  private String description;

  private Integer totalAvailable;
}

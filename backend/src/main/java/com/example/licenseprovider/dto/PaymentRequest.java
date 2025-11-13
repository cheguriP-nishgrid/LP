package com.example.licenseprovider.dto;

import com.example.licenseprovider.models.Payment;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class PaymentRequest {
    @NotNull
    private Long clientId;

    @NotNull
    private Long licenseId;

    @NotNull
    @Positive
    private BigDecimal amountPaid;

    @NotNull
    @Positive
    private BigDecimal totalAmount;

    @NotNull
    private Payment.PaymentMode paymentMode;

    @NotNull
    private LocalDateTime paymentDate;

    private String remarks;
}
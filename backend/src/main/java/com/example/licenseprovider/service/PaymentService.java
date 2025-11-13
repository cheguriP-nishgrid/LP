package com.example.licenseprovider.service;

import com.example.licenseprovider.dto.PaymentDto;
import com.example.licenseprovider.dto.PaymentRequest;
import com.example.licenseprovider.models.Client;
import com.example.licenseprovider.models.License;
import com.example.licenseprovider.models.Payment;
import com.example.licenseprovider.repositories.ClientRepository;
import com.example.licenseprovider.repositories.LicenseRepository;
import com.example.licenseprovider.repositories.PaymentRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Transactional
    public PaymentDto addPayment(PaymentRequest request) {
        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new RuntimeException("Client not found"));

        License license = licenseRepository.findById(request.getLicenseId())
                .orElseThrow(() -> new RuntimeException("License not found"));

        Payment payment = new Payment();
        BeanUtils.copyProperties(request, payment);
        payment.setClient(client);
        payment.setLicense(license);

        Payment savedPayment = paymentRepository.save(payment);

        updateLicensePaymentStatus(license, request.getTotalAmount());

        return mapEntityToDto(savedPayment);
    }

    @Transactional(readOnly = true)
    public List<PaymentDto> getAllPayments() {
        return paymentRepository.findAll().stream()
                .map(this::mapEntityToDto)
                .collect(Collectors.toList());
    }

    private void updateLicensePaymentStatus(License license, BigDecimal totalAmount) {
        if (totalAmount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Total Amount must be positive.");
        }

        BigDecimal totalPaid = paymentRepository.sumAmountPaidByLicenseId(license.getId());

        if (totalPaid.compareTo(totalAmount) >= 0) {
            license.setPaymentStatus(License.PaymentStatus.PAID);
            license.setPaidPercentage(new BigDecimal("100.00"));

            if(license.getStatus() == License.LicenseStatus.BLOCKED) {
                if (license.getEndDate().isAfter(LocalDate.now())) {
                    license.setStatus(License.LicenseStatus.ACTIVE);
                } else {
                    license.setStatus(License.LicenseStatus.EXPIRED);
                }
            }
        } else if (totalPaid.compareTo(BigDecimal.ZERO) > 0) {
            license.setPaymentStatus(License.PaymentStatus.PARTIAL);
            BigDecimal percentage = totalPaid.divide(totalAmount, 4, RoundingMode.HALF_UP)
                    .multiply(new BigDecimal("100"));
            license.setPaidPercentage(percentage.setScale(2, RoundingMode.HALF_UP));
        } else {
            license.setPaymentStatus(License.PaymentStatus.UNPAID);
            license.setPaidPercentage(BigDecimal.ZERO);
        }

        licenseRepository.save(license);
    }

    private PaymentDto mapEntityToDto(Payment payment) {
        PaymentDto dto = new PaymentDto();
        BeanUtils.copyProperties(payment, dto);
        dto.setClientId(payment.getClient().getId());
        dto.setClientCompanyName(payment.getClient().getCompanyName());
        dto.setLicenseId(payment.getLicense().getId());
        dto.setLicenseKey(payment.getLicense().getLicenseKey());
        return dto;
    }
}
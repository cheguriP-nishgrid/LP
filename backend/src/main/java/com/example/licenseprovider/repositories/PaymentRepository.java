package com.example.licenseprovider.repositories;

import com.example.licenseprovider.models.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    @Query("SELECT COALESCE(SUM(p.amountPaid), 0) FROM Payment p WHERE p.license.id = :licenseId")
    BigDecimal sumAmountPaidByLicenseId(Long licenseId);
}
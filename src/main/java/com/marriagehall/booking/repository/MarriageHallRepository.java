package com.marriagehall.booking.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.marriagehall.booking.entity.MarriageHallBooking;

public interface MarriageHallRepository
        extends JpaRepository<MarriageHallBooking, Integer> {

    // Find bookings between two dates
    List<MarriageHallBooking> findByEventDateBetween(
            LocalDate start, LocalDate end);

    // Find halls with the specified minimum capacity
    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(
            Integer capacity);

    // Find bookings by status (case-insensitive)
    List<MarriageHallBooking> findByBookingStatusIgnoreCase(
            String status);

    // Check whether a hall is already booked on a date
    boolean existsByHallNameIgnoreCaseAndEventDate(
            String hallName, LocalDate eventDate);

    // Check duplicate booking while updating an existing booking
    boolean existsByHallNameIgnoreCaseAndEventDateAndBookingIDNot(
            String hallName, LocalDate eventDate, Integer bookingID);
}
package com.marriagehall.booking.service;

import java.time.LocalDate;
import java.util.List;

import com.marriagehall.booking.dto.HallBookingDTO;

public interface MarriageHallService {

    HallBookingDTO createBooking(HallBookingDTO bookingDTO);

    List<HallBookingDTO> getAllBookings();

    HallBookingDTO getBookingById(Integer bookingID);

    HallBookingDTO updateBooking(Integer bookingID, HallBookingDTO bookingDTO);

    void deleteBooking(Integer bookingID);

    List<HallBookingDTO> getBookingsByDateRange(
            LocalDate start, LocalDate end);

    List<HallBookingDTO> getBookingsByCapacity(Integer minCapacity);

    List<HallBookingDTO> getBookingsByStatus(String status);
}
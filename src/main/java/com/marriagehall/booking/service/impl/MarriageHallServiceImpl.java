
package com.marriagehall.booking.service.impl;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.marriagehall.booking.dto.HallBookingDTO;
import com.marriagehall.booking.entity.MarriageHallBooking;
import com.marriagehall.booking.repository.MarriageHallRepository;
import com.marriagehall.booking.service.MarriageHallService;

@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {

    private final MarriageHallRepository repository;

    public MarriageHallServiceImpl(MarriageHallRepository repository) {
        this.repository = repository;
    }

    @Override
    public HallBookingDTO createBooking(HallBookingDTO bookingDTO) {

        validateBooking(bookingDTO);

        if (repository.existsByHallNameIgnoreCaseAndEventDate(
                bookingDTO.getHallName(), bookingDTO.getEventDate())) {
            throw new RuntimeException(
                    "This hall is already booked on this date.");
        }

        MarriageHallBooking booking = new MarriageHallBooking();
        copyToEntity(bookingDTO, booking);

        MarriageHallBooking savedBooking = repository.save(booking);

        return convertToDTO(savedBooking);
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getAllBookings() {

        return repository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public HallBookingDTO getBookingById(Integer bookingID) {

        MarriageHallBooking booking = repository.findById(bookingID)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found."));

        return convertToDTO(booking);
    }

    @Override
    public HallBookingDTO updateBooking(
            Integer bookingID, HallBookingDTO bookingDTO) {

        MarriageHallBooking booking = repository.findById(bookingID)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found."));

        validateBooking(bookingDTO);

        if (repository.existsByHallNameIgnoreCaseAndEventDateAndBookingIDNot(
                bookingDTO.getHallName(),
                bookingDTO.getEventDate(),
                bookingID)) {
            throw new RuntimeException(
                    "This hall is already booked on this date.");
        }

        copyToEntity(bookingDTO, booking);

        MarriageHallBooking updatedBooking = repository.save(booking);

        return convertToDTO(updatedBooking);
    }

    @Override
    public void deleteBooking(Integer bookingID) {

        if (!repository.existsById(bookingID)) {
            throw new RuntimeException("Booking not found.");
        }

        repository.deleteById(bookingID);
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByDateRange(
            LocalDate start, LocalDate end) {

        if (start == null || end == null || end.isBefore(start)) {
            throw new RuntimeException("Invalid date range.");
        }

        return repository.findByEventDateBetween(start, end)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByCapacity(
            Integer minCapacity) {

        return repository.findByHallCapacityGreaterThanEqual(minCapacity)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByStatus(String status) {

        return repository.findByBookingStatusIgnoreCase(status)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private void validateBooking(HallBookingDTO bookingDTO) {

        if (bookingDTO.getEventDate() == null
                || !bookingDTO.getEventDate().isAfter(LocalDate.now())) {
            throw new RuntimeException(
                    "Event date must be in the future.");
        }

        if (bookingDTO.getHallCapacity() == null
                || bookingDTO.getHallCapacity() <= 50) {
            throw new RuntimeException(
                    "Hall capacity must be greater than 50.");
        }

        if (bookingDTO.getRentAmount() == null
                || bookingDTO.getRentAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException(
                    "Rent amount must be greater than zero.");
        }
    }

    private void copyToEntity(
            HallBookingDTO dto, MarriageHallBooking entity) {

        entity.setCustomerName(dto.getCustomerName());
        entity.setHallName(dto.getHallName());
        entity.setEventDate(dto.getEventDate());
        entity.setHallCapacity(dto.getHallCapacity());
        entity.setRentAmount(dto.getRentAmount());
        entity.setBookingStatus(dto.getBookingStatus());
    }

    private HallBookingDTO convertToDTO(MarriageHallBooking entity) {

        HallBookingDTO dto = new HallBookingDTO();

        dto.setBookingID(entity.getBookingID());
        dto.setCustomerName(entity.getCustomerName());
        dto.setHallName(entity.getHallName());
        dto.setEventDate(entity.getEventDate());
        dto.setHallCapacity(entity.getHallCapacity());
        dto.setRentAmount(entity.getRentAmount());
        dto.setBookingStatus(entity.getBookingStatus());

        return dto;
    }
}

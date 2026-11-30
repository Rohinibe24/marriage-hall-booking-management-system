package com.marriagehall.booking.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.marriagehall.booking.dto.HallBookingDTO;
import com.marriagehall.booking.service.MarriageHallService;

@RestController
@RequestMapping("/api/v1/hall-bookings")
public class MarriageHallController {

    private final MarriageHallService service;

    public MarriageHallController(MarriageHallService service) {
        this.service = service;
    }

    // 1. Create a new booking
    @PostMapping
    public ResponseEntity<HallBookingDTO> createBooking(
            @Valid @RequestBody HallBookingDTO bookingDTO) {

        HallBookingDTO savedBooking = service.createBooking(bookingDTO);

        return new ResponseEntity<>(savedBooking, HttpStatus.CREATED);
    }

    // 2. Get all bookings
    @GetMapping
    public ResponseEntity<List<HallBookingDTO>> getAllBookings() {

        return ResponseEntity.ok(service.getAllBookings());
    }

    // 3. Get booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<HallBookingDTO> getBookingById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(service.getBookingById(id));
    }

    // 4. Update booking
    @PutMapping("/{id}")
    public ResponseEntity<HallBookingDTO> updateBooking(
            @PathVariable Integer id,
            @Valid @RequestBody HallBookingDTO bookingDTO) {

        return ResponseEntity.ok(service.updateBooking(id, bookingDTO));
    }

    // 5. Delete booking
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(
            @PathVariable Integer id) {

        service.deleteBooking(id);

        return ResponseEntity.noContent().build();
    }

    // 6. Get bookings by date range
    @GetMapping("/reports/dates")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByDateRange(
            @RequestParam LocalDate start,
            @RequestParam LocalDate end) {

        return ResponseEntity.ok(
                service.getBookingsByDateRange(start, end));
    }

    // 7. Get bookings by minimum capacity
    @GetMapping("/reports/capacity")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByCapacity(
            @RequestParam Integer minCapacity) {

        return ResponseEntity.ok(
                service.getBookingsByCapacity(minCapacity));
    }

    // 8. Get bookings by status
    @GetMapping("/reports/status")
    public ResponseEntity<List<HallBookingDTO>> getBookingsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                service.getBookingsByStatus(status));
    }
}

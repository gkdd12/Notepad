package com.example.notepad_backend;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity  // This tells Spring: "Make this a database table!"
public class Note {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;// Tells the database to auto-number your notes
	
    private String title;
    private String content; // Added this so you can actually write text!
    private LocalDate date;
    private LocalTime time;

    // IMPORTANT: Spring needs this empty constructor to "receive" notes from the web
    public Note() {
        this.date = LocalDate.now();
        this.time = LocalTime.now();
    }

    // Getters and Setters
    public Long getId() {return id;}
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public LocalDate getDate() { return date; }
    public LocalTime getTime() { return time; }
}
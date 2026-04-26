package com.example.notepad_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;

@SpringBootApplication
@RestController
@RequestMapping("/notes")
public class NotepadBackendApplication {

    // This acts as your temporary database
    //private List<Note> noteList = new ArrayList<>();
	
	@Autowired // This tells Spring to give us the "Clerk" we created
    private NoteRepository noteRepository;

	@GetMapping
    public List<Note> getAllNotes() {
        return noteRepository.findAll(); // This fetches from the real database
    }
	
	@GetMapping("/{id}")
	public Note getNote(@PathVariable Long id) {
		// .orElseThrow() is a clean way to handle missing IDs
	    return noteRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Note not found with id: " + id));
	}
	
	// Change the path to /search/{title}
	@GetMapping("/search/{title}")
	public List<Note> searchNotes(@PathVariable String title) {
	    // findByTitleContaining returns a List, so the method must return List<Note>
	    return noteRepository.findByTitleContaining(title);
	}

    @PostMapping
    public Note createNote(@RequestBody Note note) {
        return noteRepository.save(note); // This saves to the real database
    }
    
    //delete note by its id
    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable Long id) {
    	noteRepository.deleteById(id);
    }
    
    //updating existing note
    @PutMapping("/{id}")
    public Note updateNote(@PathVariable Long id,@RequestBody Note updatedNote) {
    	return noteRepository.findById(id)
                .map(note -> {
                    note.setTitle(updatedNote.getTitle());
                    note.setContent(updatedNote.getContent());
                    return noteRepository.save(note);
                })
                .orElseGet(() -> {
                    return noteRepository.save(updatedNote);
                });
    }
    
    public static void main(String[] args) {
        SpringApplication.run(NotepadBackendApplication.class, args);
    }
}
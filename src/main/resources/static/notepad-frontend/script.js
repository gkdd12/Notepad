// This runs when the page loads
window.onload = function() {
    // Only try to load notes if we are on the front.html page
    if (document.querySelector('.notesContainer')) {
        loadNotes();
    }
};

window.addEventListener('DOMContentLoaded', async () => {
    if (window.location.pathname.includes("newNote.html")) {
        const params = new URLSearchParams(window.location.search);
        const noteId = params.get('id'); // This is the ID from the URL
        if (noteId) {
            try {
                // 1. Fetch the existing note data
                const response = await fetch(`/notes/${noteId}`);
                const note = await response.json();
                // 2. Fill the inputs
                document.getElementById('title').value = note.title;
                document.getElementById('content').value = note.content;
                // 3. Swap the buttons
                document.getElementById('updateButton').style.display = 'block';
                document.getElementById('saveButton').style.display = 'none';
                // 4. Set up the Update Button click action
                document.getElementById('updateButton').onclick = async function() {
                    const updatedTitle = document.getElementById('title').value;
                    const updatedContent = document.getElementById('content').value;
                    await fetch(`/notes/${noteId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            title: updatedTitle, 
                            content: updatedContent 
                        })
                    }); 
                    window.location.href = "front.html"; // Go back after updating
                };
            } catch (error) {
                console.error("Error loading note:", error);
            }
        }
    }
});

//editing
function editNote(id){
	window.location.href = "newNote.html?id="+id;
}

//deleting
async function deleteNote(id){
	await fetch(`/notes/${id}`, { // Notice the /${id} at the end
	     method: 'DELETE'
	})
	loadNotes(); // Refresh the list so the note disappears!
}

//search title
 async function searchTitle(){
	const title = document.getElementById("searchBar").value;
	if(!title){
		alert("Please fill what u are seraching");
		return;
	}
	const response = await fetch(`/notes/search/${title}`);
	    const notes = await response.json();
	    
	    const container = document.querySelector('.notesContainer');
	    container.innerHTML = "<h1>Search Results</h1>";

	    // notes is a List (Array), so we check its length
	    if (notes.length === 0) {
	        container.innerHTML += "<p>No notes found with that title.</p>";
	        return;
	    }
	        notes.forEach(note => {
	            const noteDiv = document.createElement('div');
	            noteDiv.style.border = "1px solid #eee";
	            noteDiv.style.padding = "15px";
	            noteDiv.style.marginBottom = "10px";
	            noteDiv.style.borderRadius = "8px";
	            noteDiv.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.05)";

	            noteDiv.innerHTML = `
	                <h3>${note.title}</h3>
	                <p>${note.content}</p>
	                <small style="color: gray;">${note.date} at ${note.time}</small>
					<button onclick="deleteNote(${note.id})">Delete</button> <button onclick="editNote(${note.id})">Edit</button>
	            `;
	            container.appendChild(noteDiv);
	        });
}

async function loadNotes() {
    try {
        const response = await fetch('/notes');
        const notes = await response.json();
        const container = document.querySelector('.notesContainer');
        
        // Clear the container first
        container.innerHTML = "<h1>My Notes</h1>";

        // Loop through the notes and create HTML for each
        notes.forEach(note => {
            const noteDiv = document.createElement('div');
            noteDiv.style.border = "1px solid #eee";
            noteDiv.style.padding = "15px";
            noteDiv.style.marginBottom = "10px";
            noteDiv.style.borderRadius = "8px";
            noteDiv.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.05)";

            noteDiv.innerHTML = `
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <small style="color: gray;">${note.date} at ${note.time}</small>
				<button onclick="deleteNote(${note.id})">Delete</button> <button onclick="editNote(${note.id})">Edit</button>
            `;
            container.appendChild(noteDiv);
        });
    } catch (error) {
        console.error("Error loading notes:", error);
    }
}

// Keep your existing saveNote function below...
async function saveNote() {
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    if(!title || !content) {
        alert("Please fill in both fields!");
        return;
    }

    await fetch('/notes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ title, content })
    });

    // After saving, go back to the front page to see the new note
    window.location.href = "front.html";
}
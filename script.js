function openComplaintForm(topic) {
    // Hide all complaint form contents
    var forms = document.getElementsByClassName("complaint-form-content");
    for (var i = 0; i < forms.length; i++) {
      forms[i].classList.remove("show");
    }
  
    // Display the selected complaint form
    var selectedForm = document.getElementById("complaintForm" + topic);
    selectedForm.classList.add("show");
  }
  
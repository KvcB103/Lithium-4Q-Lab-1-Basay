function validateForm() {
    let name = document.forms["personal-info"]["username"].value;
    document.forms["personal-info"]["username"].value = username.trim();
    if(username.trim() === "") {
        alert("Name is empty");
        return false;
    }

    return true;
}
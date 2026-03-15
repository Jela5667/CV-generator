function generateCV() {
    document.getElementById("cvName").innerText =
        document.getElementById("name").value;

    document.getElementById("cvEmail").innerText =
        document.getElementById("email").value;

    document.getElementById("cvPhone").innerText =
        document.getElementById("phone").value;

    document.getElementById("cvAddress").innerText =
        document.getElementById("address").value;

    document.getElementById("cvDob").innerText =
        document.getElementById("dob").value;

    document.getElementById("cvNationality").innerText =
        document.getElementById("nationality").value;

    document.getElementById("cvEducation").innerText =
        document.getElementById("education").value;
}
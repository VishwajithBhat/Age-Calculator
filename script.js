const DOB = document.getElementById("birthdate");
const result = document.getElementById("ageOutput");

document.getElementById("ageForm").addEventListener("submit", function (e) {
    e.preventDefault(); 

    const birthDate = new Date(DOB.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }

    if (DOB.value === "") {
        result.innerHTML = `<span style="color:red;">Please select a date.</span>`;
    } else if (birthDate > today) {
        result.innerHTML = `<span style="color:red;">Invalid birthdate: it’s in the future.</span>`;
    } else {
        result.innerHTML = ` You are <strong>${age}</strong> years old.`;
    }
});

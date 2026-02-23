function reply() {
  let q = document.getElementById("question").value;

  if (q.trim() === "") {
    document.getElementById("answer").innerText = "اسأل الأول 😑";
  } else {
    document.getElementById("answer").innerText = "معرفش 🤷‍♂️";
  }
}
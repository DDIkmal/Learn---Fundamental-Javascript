// Fungsi untuk memuat latihan atau kode default ke editor
function loadExercise(code) {
  document.getElementById("code").value = code;
}

// Fungsi untuk menjalankan kode dari editor
function runCode() {
  console.log("Function runCode() dipanggil"); // Debug log
  const code = document.getElementById("code").value;
  const outputTextarea = document.getElementById("output");
  outputTextarea.value = ""; // Bersihkan output sebelumnya

  const originalConsoleLog = console.log;
  let consoleOutput = "";

  console.log = function (...args) {
    consoleOutput += args.join(" ") + "\n";
    originalConsoleLog.apply(console, args);
  };

  try {
    eval(code);
    outputTextarea.value = consoleOutput;
  } catch (error) {
    outputTextarea.value = `Error: ${error.message}`;
  } finally {
    console.log = originalConsoleLog; // Kembalikan console.log asli
  }
}

// Fungsi untuk menjalankan kode dari editor
function runFunction() {
  const code = document.getElementById("code").value; // Ambil kode dari textarea
  const outputTextarea = document.getElementById("output");
  outputTextarea.value = ""; // Bersihkan output sebelumnya

  try {
    // Bungkus kode pengguna dalam fungsi agar dapat dijalankan
    const userFunction = new Function(code);

    // Eksekusi kode dan tampilkan hasil return di Output
    const result = userFunction();

    // Periksa jika hasil return tidak undefined
    if (result !== undefined) {
      outputTextarea.value = result;
    }
  } catch (error) {
    // Tangkap error jika ada
    outputTextarea.value = `Error: ${error.message}`;
  }
}

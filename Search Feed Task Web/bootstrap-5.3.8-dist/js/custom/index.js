const input = document.getElementById("searchInput");
const results = document.getElementById("results");
const clearBtn = document.getElementById("clearBtn");

// Sample microchip data
const microchips = [
  "956 000 000 001 123",
  "956 000 000 002 456",
  "956 000 000 003 589",
  "956 000 000 004 111",
  "956 000 000 005 222",
  "956 000 000 006 333",
  "956 000 000 000 444",
  "956 000 000 008 555",
  "956 000 000 009 666"
];

// Show filtered results
input.addEventListener("input", () => {
  const value = input.value.toLowerCase();
  results.innerHTML = "";
 clearBtn.style.display = "none" ;
  if (!value) return;
  
  //clear button 
  if( value===" "){
    clearBtn.style.display= "none";
    return;
  }else{
    clearBtn.style.display= "block";
  }
  const filtered = microchips.filter(item =>
    item.toLowerCase().includes(value)
  );

  filtered.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("result-item");
    div.textContent = item;

    div.addEventListener("click", () => {
      input.value = item;
      results.innerHTML = "";
    });

    results.appendChild(div);
  });
});

// Clear input
clearBtn.addEventListener("click", () => {
  input.value = "";
  results.innerHTML = "";
  clearBtn.style.display="none";
});
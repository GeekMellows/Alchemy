const API = "https://alchemy-kd0l.onrender.com";

let token = null;

async function start() {
  const response = await fetch(`${API}/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email: "ronjle@hotmail.com",
      nick: "Ronja",
      pin: "2282",
    }),
  });

  const data = await response.json();
  token = data.token;

  console.log("TOKEN:", token);
}

async function getStatus() {
  const response = await fetch(`${API}/status`, {
    headers: {
      Authorization: token,
    },
  });

  const data = await response.json();
  console.log("STATUS:", data);

  return data;
}

async function submit(answer) {
  const response = await fetch(`${API}/submit`, {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      answer: answer,
    }),
  });

  const data = await response.json();
  console.log("SUBMIT RESULT:", data);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  await start();

  while (true) {
    const status = await getStatus();

    if (status.challengeId === 1) {
      await submit(4);
    } else if (status.challengeId === 2) {
      await submit("pi");
    } else if (status.challengeId === 3) {
      await submit("Gold,Quicksilver,Silver,Iron,Gold");
    } else if (status.challengeId === 4) {
      await submit("silver");
    } else if (status.challengeId === 5) {
      const input = "01110110011001010101010101100011010010101100101";

      let result = "";

      for (let i = 0; i < input.length; i += 5) {
        const A = input[i] === "1";
        const B = input[i + 1] === "1";
        const C = input[i + 2] === "1";
        const D = input[i + 3] === "1";
        const E = input[i + 4] === "1";

        const A_out = (A && B) || !C;
        const B_out = !(C ^ D && D && E);

        result += A_out ? "1" : "0";
        result += B_out ? "1" : "0";
      }

      console.log("RESULT:", result);

      const decimal = parseInt(result, 2);
      console.log("DECIMAL:", decimal);

      await submit(decimal.toString());
    } else {
      console.log("NEW PROMPT:", status.prompt);
      break;
    }

    await sleep(3000);
  }
}
function binaryToText(binary) {
  let result = "";

  for (let i = 0; i < binary.length; i += 8) {
    const byte = binary.slice(i, i + 8);
    const charCode = parseInt(byte, 2);
    result += String.fromCharCode(charCode);
  }

  return result;
}
function xorDecode(text, key) {
  let result = "";

  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key);
  }

  return result;
}
run();

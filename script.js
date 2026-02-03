// YES button action

function yes() {

  document.body.innerHTML = `

    <style>

      body {

        background: #ffe6ec;

        display: flex;

        justify-content: center;

        align-items: center;

        height: 100vh;

        font-family: Arial;

        overflow: hidden;

      }

      .box {

        background: white;

        padding: 30px 40px;

        border-radius: 16px;

        box-shadow: 0 10px 30px rgba(0,0,0,0.15);

        text-align: center;

        color: black;

        font-size: 24px;

        z-index: 2;

      }

      .heart {

        position: fixed;

        top: -20px;

        font-size: 24px;

        animation: fall linear forwards;

        z-index: 1;

      }

      @keyframes fall {

        to {

          transform: translateY(110vh);

          opacity: 0;

        }

      }

    </style>

    <div class="box">

      Hayeeeee, Yes As Always, Merku mlm tha na Jaan😉❤️<br>

      Thank You Soo Much Munazzah Meri Jaan To always be a part of my life , I LOVE YOU FOREVER ♾️ 💖

    </div>

  `;

  // hearts falling

  setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);

  }, 300);

}

// NO button movement (THIS WAS MISSING)

const no = document.getElementById("no");

no.addEventListener("mouseover", () => {

  no.style.position = "absolute";

  no.style.left = Math.random() * 80 + "%";

  no.style.top = Math.random() * 80 + "%";

});
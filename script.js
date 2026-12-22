"use strict";

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");

function drawStarterScreen() {
  const { width, height } = canvas;
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#263746");
  sky.addColorStop(1, "#17232d");

  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "rgb(231 201 142 / 8%)";
  context.beginPath();
  context.arc(width / 2, height * 0.43, 142, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "rgb(231 201 142 / 45%)";
  context.lineWidth = 1;
  context.beginPath();
  context.arc(width / 2, height * 0.43, 112, 0, Math.PI * 2);
  context.stroke();

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#e7c98e";
  context.font = "600 15px Segoe UI, sans-serif";
  context.letterSpacing = "0.24em";
  context.fillText("YOUR ADVENTURE BEGINS HERE", width / 2, height * 0.41);

  context.fillStyle = "#f5f0e6";
  context.font = "700 48px Georgia, serif";
  context.letterSpacing = "0.02em";
  context.fillText("History Quest", width / 2, height * 0.51);
}

drawStarterScreen();

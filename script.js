let roads = []; 
let buildings = [];
let size = 30;
let palette = [
  [184, 94, 73], [184, 94, 73],  
  [156, 170, 100], [156, 170, 100],
  [245, 203, 56],
  [223, 214, 206], [223, 214, 206]         
];
let isNight = false;
let btn;

function setup() {
  createCanvas(windowWidth, windowHeight);

  btn = createButton("🌙");
  btn.position(20, 20);
  btn.mousePressed(toggleNight);

  randomSeed(2);

  generateVerticalRoads();
  generateHorizontalRoads();
  generateBuildings();
}

function draw() {
  if (isNight) {
    background(20, 30, 60);
  } else {
    background(155, 208, 232);
  }
  drawRoads();
  drawBuildings();
  drawInfo();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  roads = [];
  buildings = [];

  generateVerticalRoads();
  generateHorizontalRoads();
  generateBuildings();
}

// --------------------------------------------------------------------------

function getColor(c) {

  if (!isNight) return c;

  // 나이트 모드 변환 규칙
  if (c[0] === 184) return [255, 140, 140]; 
  if (c[0] === 156) return [80, 100, 60];   // 초록
  if (c[0] === 245) return [200, 180, 80];  // 노랑 
  if (c[0] === 223) return [100];           

  return c;
}

function toggleNight() {
  isNight = !isNight;
}

function generateVerticalRoads() {
  let verticalPositions = [120, 180, 300, 510, 900, 990, 1530, 1800]; // 세로줄 위치

  verticalPositions.forEach((x, colIndex) => {
    let count = 1;

    for (let y = 0; y < height; y += size) {

      let colorIndex = floor(random(palette.length));

      roads.push({
        ids: [`${colIndex + 1}v${count}`],
        x: x,
        y: y,
        size: size,
        type: "vertical",
        color: palette[colorIndex]
      });

      count++;
    }
  });
}

function generateHorizontalRoads() {
  let horizontalPositions = [30, 150, 360, 750, 870];

  horizontalPositions.forEach((y, rowIndex) => {
    let count = 1;

    for (let x = 0; x < width; x += size) {

      // 이미 존재하는 블록인지 확인 (교차 체크)
      let existing = roads.find(r => r.x === x && r.y === y);

      if (existing) {
        // 교차점 → ID 추가
        existing.ids.push(`${rowIndex + 1}h${count}`);
        existing.type = "intersection";
      } else {
        // 새로 생성
        let colorIndex = floor(random(palette.length));

        roads.push({
          ids: [`${rowIndex + 1}h${count}`],
          x: x,
          y: y,
          size: size,
          type: "horizontal",
          color: palette[colorIndex]
        });
      }

      count++;
    }
  });
}

let buildingCount = 1;

function generateBuildings() {

  buildings.push({
    id: `b${buildingCount++}`,
    x: 1530,
    y: 390,
    w: 30,
    h: 360,
    color: [155, 208, 232]
  });
  
  buildings.push({
    id: `b${buildingCount++}`,
    x: 1530,
    y: 780,
    w: 30,
    h: 90,
    color: [155, 208, 232]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 1530,
    y: 900,
    w: 30,
    h: 120,
    color: [155, 208, 232]
  });

  buildings.push({
    id: `b${buildingCount++}`,  //풀숲  !
    x: 540,
    y: 180,
    w: 360,
    h: 180,
    color: [156, 170, 100],

    isClickable: true,
    link: "project1.html",
    title: "Project 1",
    desc: "???"
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 570,
    y: 240,
    w: 90,
    h: 30,
    color: [245, 203, 56]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 750,
    y: 270,
    w: 90,
    h: 30,
    color: [245, 203, 56]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 600,
    y: 210,
    w: 30,
    h: 90,
    color: [245, 203, 56]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 780,
    y: 240,
    w: 30,
    h: 90,
    color: [245, 203, 56]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 600,
    y: 240,
    w: 30,
    h: 30,
    color: [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`,
    x: 780,
    y: 270,
    w: 30,
    h: 30,
    color: [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 운동장  !
    x: 1260,
    y: 420,
    w: 450,
    h: 300,
    color:  [156, 170, 100],

    isClickable: true,
    link: "project2.html",
    title: "Project 2",
    desc: "???"
  });

  buildings.push({
    id: `b${buildingCount++}`, // 빌딩 1  !
    x: 1050,
    y: 0,
    w: 120,
    h: 360,
    color:  [223, 214, 206],

    isClickable: true,
    link: "project3.html",
    title: "Project 3",
    desc: "???"
  });

  buildings.push({
    id: `b${buildingCount++}`, // 빌딩 2
    x: 1200,
    y: 120,
    w: 120,
    h: 240,
    color:  [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 빌딩 3
    x: 1350,
    y: 210,
    w: 120,
    h: 150,
    color:  [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 빌딩 4-1
    x: 1410,
    y: 90,
    w: 90,
    h: 60,
    color:  [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 빌딩 4-2
    x: 1410,
    y: 180,
    w: 90,
    h: 180,
    color:  [223, 214, 206]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 1
    x: 30, 
    y: 420,
    w: 90,
    h: 120,
    color:   [184, 94, 73]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 2  !
    x: 0, 
    y: 570,
    w: 90,
    h: 60,
    color:   [184, 94, 73],

    isClickable: true,
    link: "project4.html",
    title: "Project 4",
    desc: "???"
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 3
    x: 30, 
    y: 660,
    w: 90,
    h: 60,
    color:   [184, 94, 73]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 4
    x: 0, 
    y: 810,
    w: 90,
    h: 60,
    color:   [184, 94, 73]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 5
    x: 210, 
    y: 420,
    w: 60,
    h: 150,
    color:   [184, 94, 73]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 6
    x: 240, 
    y: 600,
    w: 60,
    h: 150,
    color:   [184, 94, 73]
  });

  buildings.push({
    id: `b${buildingCount++}`, // 벽돌집 7  !
    x: 210, 
    y: 780,
    w: 60,
    h: 60,
    color:   [184, 94, 73],

    isClickable: true,
    link: "project5.html",
    title: "Project 5",
    desc: "???"
  });
}

//---------------------------------------------------------------------------------

function isMouseOverRect(x, y, w, h) {
  return (
    mouseX > x &&
    mouseX < x + w &&
    mouseY > y &&
    mouseY < y + h
  );
}

function drawRoads() {
  noStroke();
  
  roads.forEach(r => {
    let centerX = r.x + r.size / 2;
    let centerY = r.y + r.size / 2;

    let d = dist(mouseX, mouseY, centerX, centerY);

    let maxDist = 150; // 반응 범위
    let maxOffset = 20; // 최대 커짐

    let offset = 0;

    if (d < maxDist) {
      offset = map(d, 0, maxDist, maxOffset, 0);
    }

    fill(getColor(r.color));

    rect(
      r.x - offset / 2,
      r.y - offset / 2,
      r.size + offset,
      r.size + offset
    );
  });
}

function drawBuildings() {
  noStroke();

  buildings.forEach(b => {
    let centerX = b.x + b.w / 2;
    let centerY = b.y + b.h / 2;

    let d = dist(mouseX, mouseY, centerX, centerY);

    let maxDist = 100;
    let maxOffset = 15;

    let offset = 0;

    if (d < maxDist) {
      offset = map(d, 0, maxDist, maxOffset, 0);
    }
    let c = b.color;

    if (b.isClickable) {
      c = [
        min(c[0] + 20, 255),
        min(c[1] + 20, 255),
        min(c[2] + 20, 255)
      ];
    }

    // 가까이 가면 강조
    if (b.isClickable && d < 120) {
      c = [
        min(c[0] + 40, 255),
        min(c[1] + 40, 255),
        min(c[2] + 40, 255)
      ];
    }

    fill(getColor(c));

    rect(
      b.x - offset / 2,
      b.y - offset / 2,
      b.w + offset,
      b.h + offset
    );
  });
}

function drawInfo() {

  buildings.forEach(b => {

    if (!b.isClickable) return;

    let centerX = b.x + b.w / 2;
    let centerY = b.y + b.h / 2;

    let d = dist(mouseX, mouseY, centerX, centerY);

    let triggerDist = 150; // 이 안에 들어오면 표시

    if (d < triggerDist) {

      fill(0);
      noStroke();
      textSize(21);
      textAlign(LEFT);

      text(b.title, mouseX + 15, mouseY);
      text(b.desc, mouseX + 15, mouseY + 18);
    }
  });
}

function mousePressed() {

  buildings.forEach(b => {

    if (!b.isClickable) return;

    if (
      mouseX > b.x &&
      mouseX < b.x + b.w &&
      mouseY > b.y &&
      mouseY < b.y + b.h
    ) {
      window.location.href = b.link;
    }
  });
}
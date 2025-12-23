function RightTriangle(a, b, angle) {
    this.a = a;
    if (!angle) {
        this.b = b;
    } else {
        this.b = a * Math.tan(toRadians(angle));
    }
    this.cSquared = this.a * this.a + this.b * this.b;
    this.cSurd = simplifySurd(this.cSquared);
    this.cDec = Math.sqrt(this.cSquared);
    this.area = this.a * this.b / 2;
    this.perimeter = this.a + this.b + this.cDec;
    var c = this.cDec;
    this.A = Math.acos((c * c + this.b * this.b - this.a * this.a) / (2 * c * this.b)) * 180 / Math.PI;
    this.B = Math.acos((this.a * this.a + c * c - this.b * this.b) / (2 * this.a * c)) * 180 / Math.PI;
    this.C = Math.acos((this.a * this.a + this.b * this.b - c * c) / (2 * this.a * this.b)) * 180 / Math.PI;
    this.display = function (a, b, c, A, B, C) {
        var size = 200;
        var scale = size * 0.75 / (1.2 * Math.max(this.a, this.b));
        var gap = 12;
        var x1 = size * 0.05;
        var y1 = size * 0.8;
        var x2 = size * 0.05 + this.a * scale;
        var y2 = size * 0.8 - this.b * scale;
        var svgData = "<svg width='" + size + "' height='" + size + "'>";
        svgData += "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y1 + "' stroke='black' />";
        svgData += "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='black' />";
        svgData += "<line x1='" + x2 + "' y1='" + y2 + "' x2='" + x2 + "' y2='" + y1 + "' stroke='black' />";
        svgData += "<line x1='" + (x2 - gap) + "' y1='" + y1 + "' x2='" + (x2 - gap) + "' y2='" + (y1 - gap) + "' stroke='black' />";
        svgData += "<line x1='" + (x2 - gap) + "' y1='" + (y1 - gap) + "' x2='" + x2 + "' y2='" + (y1 - gap) + "' stroke='black' />";
        svgData += "<text x='" + (x2 - (x2 - x1) / 2 - gap / 2) + "' y='" + (y1 + 1.8 * gap) + "' font-size='0.7em' fill='#000000'>" + a + "</text>";
        svgData += "<text x='" + (x2 + 0.5 * gap) + "' y='" + (y1 - (y1 - y2) / 2 + gap / 1.2) + "' font-size='0.7em' fill='#000000'>" + b + "</text>";
        svgData += "<text x='" + ((x2 - x1) / 2 - gap) + "' y='" + (y1 - (y1 - y2) / 2 - gap) + "' font-size='0.7em' fill='#000000'>" + c + "</text>";
        if (A) {
            svgData += "<text x='" + (x1 + gap / 1.2) + "' y='" + (y1 - gap / 4) + "' font-size='0.6em' fill='#000000'>" + A + "</text>";
        }
        svgData += "</svg>";
        return svgData;
    };
}
function Cuboid(l, w, h) {
    this.l = l;
    this.w = w;
    this.h = h;
    this.volume = l * w * h;
    this.a1 = l * w;
    this.a2 = l * h;
    this.a3 = w * h;
    this.sa = 2 * (this.a1 + this.a2 + this.a3);
}
function BarModel(top, bottom, topValues, bottomValues, size) {
    // top array must sum to 1. e.g [0.2, 0.2, 0.5, 0.1] topValues are the values of each part
    this.top = top;
    this.bottom = bottom;
    this.topValues = topValues;
    this.bottomValues = bottomValues;
    this.size = size;
    this.display = function () {
        var barWidth = this.size * 0.85;
        var barHeight = this.size / 8;
        var heightRatio = 3;
        var startX = Math.round((this.size / 2 - barWidth / 2));
        var startY = Math.round((this.size / (heightRatio * 2) - barHeight));
        var svgData = "<div>";
        svgData += "<svg width='" + this.size + "' height='" + this.size / heightRatio + "'>";
        svgData += "<rect fill='#ffffff' stroke='black' width='" + barWidth + "' height='" + (barHeight * 2) + "' x='" + startX + "' y='" + startY + "'/>";
        svgData += "<line x1='" + startX + "' y1='" + (startY + barHeight) + "' x2='" + (startX + barWidth) + "' y2='" + (startY + barHeight) + "' stroke='black' />";
        var fontSize = barHeight / 1.5;
        var shift = startX;
        for (var i = 0; i < this.top.length; i++) {
            shift += barWidth * this.top[i];
            svgData += "<line x1='" + shift + "' y1='" + startY + "' x2='" + shift + "' y2='" + (startY + barHeight) + "' stroke='black' />";
            var text = topValues[i].toString();
            if (topValues[i] !== "&#119909;") {
                var textLength = text.length;
            } else {
                textLength = 1;
            }
            svgData += "<text x='" + (shift - (barWidth * this.top[i] / 2) - textLength * fontSize / 3) + "' y='" + (startY + barHeight / 1.4) + "' font-size='" + fontSize + "' fill='#000000'>" + text + "</text>";
        }
        shift = startX;
        for (i = 0; i < this.bottom.length; i++) {
            shift += barWidth * (this.bottom[i]);
            svgData += "<line x1='" + shift + "' y1='" + (startY + barHeight) + "' x2='" + shift + "' y2='" + (startY + 2 * barHeight) + "' stroke='black' />";
            var text = bottomValues[i].toString();
            if (bottomValues[i] !== "&#119909;") {
                var textLength = text.length;
            } else {
                textLength = 1;
            }
            svgData += "<text x='" + (shift - (barWidth * this.bottom[i] / 2) - textLength * fontSize / 3) + "' y='" + (startY + barHeight + barHeight / 1.4) + "' font-size='" + fontSize + "' fill='#000000'>" + text + "</text>";
        }
        svgData += "</svg></div>";
        return svgData;
    };
}
function Pyramid(layers, values, size) {
    this.layers = layers;
    this.values = values;
    this.size = size;
    this.display = function () {
        var brickWidth = Math.round(0.95 * this.size / this.layers);
        var brickHeight = Math.round(brickWidth / 1.6);
        var totalBricks = 0.5 * this.layers * (this.layers + 1);
        var currentRow = 1;
        var rowBrick = 0;
        var svgData = "<div>";
        svgData += "<svg width='" + this.size + "' height='" + this.size + "'>";
        for (var i = 1; i <= totalBricks; i++) {
            var x = Math.floor((this.size / 2) - (currentRow / 2 * brickWidth) + (rowBrick * brickWidth));
            var y = Math.floor(20 + (currentRow - 1) * brickHeight);
            var text = this.values[i - 1].toString();
            if (this.values[i - 1] !== "&#119909;") {
                var textLength = text.length;
            } else {
                textLength = 1;
            }
            svgData += "<rect fill='#ffffff' stroke='black' width='" + brickWidth + "' height='" + brickHeight + "' x='" + x + "' y='" + y + "'/>";
            svgData += "<text x='" + ((x + brickWidth / 2) - (textLength / 2 * brickHeight * 0.8) / 2) + "' y='" + (y + brickHeight * 0.8) + "' font-size='" + brickHeight * 0.8 + "' fill='#000000'>" + text + "</text>";
            rowBrick++;
            if (i === 0.5 * currentRow * (currentRow + 1)) {
                currentRow++;
                rowBrick = 0;
            }
        }
        svgData += "</svg></div>";
        return svgData;
    };
}
function GridArray(x, y, counters, size) {
    // counters true -> circles, counters false -> squares 
    this.x = x;
    this.y = y;
    this.counters = counters;
    this.size = size;
    this.display = function (shadedProportion) {
        var svgData = "<div>";
        var squareSize = Math.round(0.9 * this.size / Math.max(this.x, this.y));
        svgData += "<svg width='" + Math.round(squareSize * (this.x + 0.5)) + "' height='" + Math.round(squareSize * (this.y + 0.5)) + "'>";
        var gap = Math.floor(squareSize * 0.45);
        var count = 0;
        var total = this.x * this.y;
        for (var i = 0; i < this.x; i++) {
            for (var j = 0; j < this.y; j++) {
                var xPos = gap + Math.round(i * squareSize);
                var yPos = gap + Math.round(j * squareSize);
                if ((count / total) < shadedProportion) {
                    var fill = "#cccccc";
                } else {
                    fill = "#ffffff";
                }
                count++;
                if (this.counters) {
                    svgData += "<circle fill='" + fill + "' stroke='black' r='" + Math.round(squareSize / 2.2) + "' cx='" + (xPos + squareSize / 2) + "' cy='" + (yPos + squareSize / 2) + "'/>";
                } else {
                    svgData += "<rect fill='" + fill + "' stroke='black' width='" + squareSize + "' height='" + squareSize + "' x='" + xPos + "' y='" + yPos + "'/>";
                }
            }
        }
        svgData += "</svg></div>";
        return svgData;
    };
}
function Inequality(a, b, aSign, bSign, mult, constant) {
    //inequalities[i] = new Inequality(min, max, getRandom(1, 2), getRandom(1, 2), getRandom(1, 10), getRandom(-10, 10));
    this.a = a;
    this.b = b;
    switch (aSign) {
        case 1:
            this.aSign = "&lt;";
            this.aFill = "#ffffff";
            break;
        case 2:
            this.aSign = "&le;";
            this.aFill = "#000000";
            break;
        case 3:
            this.aSign = "&gt;";
            this.aFill = "#ffffff";
            break;
        case 4:
            this.aSign = "&ge;";
            this.aFill = "#000000";
            break;
    }
    switch (bSign) {
        case 1:
            this.bSign = "&lt;";
            this.bFill = "#ffffff";
            break;
        case 2:
            this.bSign = "&le;";
            this.bFill = "#000000";
            break;
        case 3:
            this.bSign = "&gt;";
            this.bFill = "#ffffff";
            break;
        case 4:
            this.bSign = "&ge;";
            this.bFill = "#000000";
            break;
    }
    this.elements = [];
    if (this.aSign === "&le;") {
        this.elements.push(this.a);
    }
    for (var i = (1 + this.a); i < this.b; i++) {
        this.elements.push(i);
    }
    if (this.bSign === "&le;") {
        this.elements.push(i);
    }

    var startX = 25;
    var endX = 175;
    this.set = "\\(\\{" + this.elements + "\\}\\)";
    this.simple = "\\(" + this.a + this.aSign + "x" + this.bSign + this.b + "\\)";
    this.algebraic = "\\(" + ((this.a * mult) + constant) + this.aSign + fixTerm(mult, "x", true) + fixTerm(constant, "", false) + this.bSign + ((this.b * mult) + constant) + "\\)";
    this.diagram = "<svg width='200' height='60'>";
    this.diagram += "<line x1='" + startX + "' y1='15' x2='" + endX + "' y2='15' stroke='black' />";
    this.diagram += "<line x1='0' y1='35' x2='200' y2='35' stroke='black' />";
    //arrows
    this.diagram += "<line x1='0' y1='35' x2='5' y2='40' stroke='black' />";
    this.diagram += "<line x1='200' y1='35' x2='195' y2='40' stroke='black' />";
    this.diagram += "<line x1='0' y1='35' x2='5' y2='30' stroke='black' />";
    this.diagram += "<line x1='200' y1='35' x2='195' y2='30' stroke='black' />";
    // dashes

    var step = (endX - startX) / (this.b - this.a);
    for (var i = 0; i <= parseInt(this.b - this.a); i++) {
        this.diagram += "<line x1='" + (startX + (step * i)) + "' y1='30' x2='" + (startX + (step * i)) + "' y2='40' stroke='black' />";
    }

    this.diagram += "<circle cx='" + startX + "' cy='15' r='6' stroke='black' fill='" + this.aFill + "' />";
    var text = this.a.toString();
    this.diagram += "<text x='" + (startX - text.length * 4) + "' y='60' fill='#000000'>" + this.a + "</text>";
    this.diagram += "<circle cx='" + endX + "' cy='15' r='6' stroke='black'  fill='" + this.bFill + "' />";
    var text = this.b.toString();
    this.diagram += "<text x='" + (endX - text.length * 4) + "' y='60' fill='#000000'>" + this.b + "</text>";
    this.diagram += "<text  font-size='0.8em' x='190' y='55' fill='#000000'>&#119909;</text>";
    this.diagram += "</svg>";
}
function PieChart(rows, totalFactors) {
    var factors = [2, 3, 2, 3, 2, 5];
    var totalFactors = totalFactors;
    this.frequencies = [];
    this.angles = [];
    this.rows = rows;
    var colour = ["Red", "Green", "Blue", "Yellow", "Purple"];
    var country = ["England", "France", "Ireland", "Scotland", "Wales"];
    var transport = ["Car", "Bus", "Walk", "Cycle", "Train"];
    var drink = ["Tea", "Coffee", "Juice", "Milk", "Water"];
    var year = ["Y7", "Y8", "Y9", "Y10", "Y11"];
    var genre = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi"];
    switch (getRandom(0, 5)) {
        case 0:
            this.category = colour;
            this.header = "Colour";
            break;
        case 1:
            this.category = country;
            this.header = "Country";
            break;
        case 2:
            this.category = transport;
            this.header = "Transport";
            break;
        case 3:
            this.category = drink;
            this.header = "Drink";
            break;
        case 4:
            this.category = year;
            this.header = "Year";
            break;
        case 5:
            this.category = genre;
            this.header = "Genre";
            break;
    }
    this.total = 1;
    for (var i = 0; i < totalFactors; i++) {
        var x = getRandom(1, factors.length - 1);
        this.total *= factors[x];
        factors.splice(x, 1);
    }
    var tempTotal = this.total;
    for (i = 0; i < this.rows - 1; i++) {
        x = getRandom(tempTotal / 4, tempTotal / 2);
        this.frequencies[i] = x;
        this.angles[i] = roundError(this.frequencies[i] / this.total * 360);
        tempTotal -= x;
    }
    this.frequencies[i] = tempTotal;
    this.angles[i] = roundError(this.frequencies[i] / this.total * 360);
    this.display = function (blank) {
        var svgData = "<div>";
        var size = 300;
        var radius = Math.floor(size / 2.1);
        var centre = size / 2;
        svgData += "<svg width='" + size + "' height='" + size + "'>";
        svgData += "<circle fill='#ffffff' stroke='black' r='" + radius + "' cx='" + centre + "' cy='" + centre + "'/>";
        if (!blank) {
            var totalAngle = -90;
            var textAngle = -90;
            for (var i = 0; i < this.rows; i++) {
                textAngle = totalAngle;
                var opp = radius * Math.sin(toRadians(totalAngle));
                var adj = radius * Math.cos(toRadians(totalAngle));
                totalAngle += this.angles[i];
                textAngle += this.angles[i] / 2;
                var testOpp = 0.6 * radius * Math.sin(toRadians(textAngle));
                var textAdj = 0.6 * radius * Math.cos(toRadians(textAngle));
                var text = this.category[i].toString().substring(0, 3);
                svgData += "<line x1='" + centre + "' y1='" + centre + "' x2='" + (centre + adj) + "' y2='" + (centre + opp) + "' stroke='black' />";
                svgData += "<text x='" + (centre + textAdj - radius / 15) + "' y='" + (centre + testOpp) + "' font-size='" + radius / 12 + "' fill='#000000'>" + text + "</text>";
            }
        } else {
            svgData += "<circle fill='#000000' stroke='black' r='" + 1 + "' cx='" + centre + "' cy='" + centre + "'/>";
        }
        svgData += "</svg></div>";
        return svgData;
    };
}
function Angle(initial, angle, size) {
    this.initial = initial;
    this.angle = angle;
    if (size) {
        this.size = size;
    }
    if (angle < 90) {
        this.type = "acute";
    } else if (angle % 360 === 90) {
        this.type = "right angle";
    } else if (angle % 360 < 180) {
        this.type = "obtuse";
    } else if (angle % 360 === 180) {
        this.type = "straight line";
    } else if (angle % 360 < 360) {
        this.type = "reflex";
    } else if (angle % 360 === 360) {
        this.type = "whole turn";
    }
    this.display = function () {
        var svgData = "<div>";
        if (!this.size) {
            var size = 300;
        } else {
            size = this.size;
        }
        var centre = size / 2;
        var length = size / 2.2;
        var leg1x = length * Math.sin(toRadians(this.initial));
        var leg1y = length * Math.cos(toRadians(this.initial));
        var leg2x = length * Math.sin(toRadians(this.initial + this.angle));
        var leg2y = length * Math.cos(toRadians(this.initial + this.angle));
        svgData += "<svg width='" + size + "' height='" + size + "'>";
        svgData += "<line x1='" + centre + "' y1='" + centre + "' x2='" + (centre + leg1x) + "' y2='" + (centre + leg1y) + "' stroke='black' />";
        svgData += "<line x1='" + centre + "' y1='" + centre + "' x2='" + (centre + leg2x) + "' y2='" + (centre + leg2y) + "' stroke='black' />";
        var sweep = 0;
        var shift = (-centre / 3);
        if (this.angle > 180) {
            sweep = 1;
            shift = (centre / 3.5);
        }
        svgData += "<path d=' M " + (centre + leg1x / 3) + " " + (centre + leg1y / 3) + " A " + shift + " " + shift + " 0 " + sweep + " 0 " + (centre + leg2x / 3) + " " + (centre + leg2y / 3) + "' fill='none' stroke='black' />";
        svgData += "</svg></div>";
        return svgData;
    };
}
function MovingObject() {
    var objects = ["snail", "horse", "car", "sprinter", "aeroplane"];
    var baseSpeeds = [2 * getRandom(5, 20), getRandom(8, 18), 5 * getRandom(8, 12), getRandom(8, 20) / 2, 50 * getRandom(8, 20)];
    var distanceUnits = ["centimetres", "metres", "kilometres", "metres", "kilometres"];
    var distanceSuffix = ["cm", "m", "km", "m", "km"];
    var timeUnits = ["hour", "second", "hour", "second", "hour"];
    var timeSuffix = ["h", "s", "h", "s", "h"];
    var x = getRandom(0, objects.length - 1);
    this.name = objects[x];
    this.baseSpeed = baseSpeeds[x];
    this.distanceUnit = distanceUnits[x];
    this.distanceSuffix = distanceSuffix[x];
    this.timeUnit = timeUnits[x];
    this.timeSuffix = timeSuffix[x];
}
function Circle(radius, size, unit, showingRadius, showingDiameter) {
    this.radius = radius;
    this.diameter = 2 * radius;
    this.area = radius * radius
    this.size = size;
    this.unit = unit;
    this.showingRadius = showingRadius;
    this.showingDiameter = showingDiameter;
    this.areaPi = this.radius * this.radius + "&pi;";
    this.areaDec = Math.round(10 * this.radius * this.radius * Math.PI) / 10;
    this.circumferencePi += 2 * this.radius + "&pi;";
    this.circumferenceDec += Math.round(10 * 2 * this.radius * Math.PI) / 10;

    this.display = function () {
        var svgData = "<div>";
        if (!this.size) {
            var size = 140;
        } else {
            size = this.size;
        }
        var max = size;
        var radius = max / 2.4;
        var x2 = radius;
        var y2 = 0;
        svgData += "<svg width='" + max + "' height='" + max + "'>";
        svgData += "<circle cx='" + max / 2 + "' cy='" + max / 2 + "' r='" + radius + "' stroke='black' fill='#ffffff' />";
        svgData += "<circle cx='" + max / 2 + "' cy='" + max / 2 + "' r='" + 1 + "' stroke='black' fill='#000000' />";
        if (this.showingRadius) {
            svgData += "<line x1='" + max / 2 + "' y1='" + max / 2 + "' x2='" + (max / 2 + x2) + "' y2='" + (max / 2 + y2) + "' stroke='black' />";
            svgData += "<text x='" + (max / 2) + "' y='" + (max / 2 + y2 / 2 - 5) + "' font-size='18px' fill='#000000'>" + this.radius + " " + this.unit + "</text>";
        }
        if (this.showingDiameter) {
            svgData += "<line x1='" + (max / 2 - radius) + "' y1='" + max / 2 + "' x2='" + (max / 2 + x2) + "' y2='" + (max / 2 + y2) + "' stroke='black' />";
            svgData += "<text x='" + (max / 3) + "' y='" + (max / 2 + y2 / 2 - 5) + "' font-size='18px' fill='#000000'>" + this.diameter + " " + this.unit + "</text>";
        }
        svgData += "</svg></div>";
        return svgData;
    }
}
function SquareGridShape(x, y, size, points, showingGrid) {
    this.x = x;
    this.y = y;
    this.size = this.size;
    this.points = points;
    this.showingGrid = showingGrid;
    this.size = size;
    this.display = function () {
        var svgData = "<div>";
        var squareSize = Math.round(0.9 * this.size / Math.max(this.x, this.y));
        svgData += "<svg width='" + Math.round(squareSize * (this.x + 0.5)) + "' height='" + Math.round(squareSize * (this.y + 0.5)) + "'>";
        var gap = Math.floor(squareSize * 0.45);
        if (this.showingGrid) {
            for (var i = 0; i < this.x; i++) {
                for (var j = 0; j < this.y; j++) {
                    var xPos = gap + Math.round(i * squareSize);
                    var yPos = gap + Math.round(j * squareSize);
                    svgData += "<rect fill='#ffffff' stroke='#888888' width='" + squareSize + "' height='" + squareSize + "' x='" + xPos + "' y='" + yPos + "'/>";
                }
            }
        }
        for (i = 0; i < points.length; i++) {
            svgData += "<circle fill='#000000' stroke='black' r='" + points[i].size + "' cx='" + (gap + points[i].x * squareSize) + "' cy='" + (gap + points[i].y * squareSize) + "'/>";
            if (points[i].joined) {
                var init = i - 1;
                if (init < 0) {
                    init += points.length;
                }
                svgData += "<line stroke-width='2' x1='" + (gap + points[init].x * squareSize) + "' y1='" + (gap + points[init].y * squareSize) + "' x2='" + (gap + points[i].x * squareSize) + "' y2='" + (gap + points[i].y * squareSize) + "' stroke='black' />";
            }
        }
        svgData += "</svg></div>";
        return svgData;
    };
}
function TenFrame(height, value) {
    this.height = height;
    this.value = value;
    this.totalItems = Math.max(1, Math.ceil(this.value / 10));
    this.x = this.height * 5;
    this.y = this.height * 2.5;
    this.split = 5;


    this.display = function () {
        var svgData = "<div>";
        svgData += "<svg width='" + this.x * 2 + "' height='" + this.height * 3 * this.totalItems + "'>";
        var radius = this.height / 2;
        var gap = radius * 0.2;
        var rows = 5;
        var xShift = 0;
        var yShift = 0;
        var total = this.value;
        for (var j = 0; j < this.totalItems; j++) {
            for (var i = 0; i <= rows; i++) {
                var x1 = this.x - radius * rows + radius * (2 * i);
                var x2 = this.x - radius * rows + radius * (2 * i);
                var y1 = this.y - radius * 2 + j * (radius + gap) * 4 - radius * this.totalItems;
                var y2 = this.y + radius * 2 + j * (radius + gap) * 4 - radius * this.totalItems;
                svgData += "<line stroke-width='2' x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='black' />";
            }
            for (i = 0; i <= 2; i++) {
                var x1 = this.x - radius * rows;
                var y1 = this.y - radius * 2 + radius * 2 * i + j * (radius + gap) * 4 - radius * this.totalItems;
                var x2 = this.x - radius * rows + radius * (2 * rows);
                var y2 = this.y - radius * 2 + radius * 2 * i + j * (radius + gap) * 4 - radius * this.totalItems;
                svgData += "<line stroke-width='2' x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='black' />";
            }
            yShift = 0;
            xShift = 0;
            if (total > 0) {
                for (i = 0; i < 10; i++) {
                    var cx = this.x - radius * 4 + xShift * radius * 2;
                    var cy = this.y - radius + yShift * radius * 2 + j * (radius + gap) * 4 - radius * this.totalItems;
                    svgData += "<circle fill='#ffaaaa' stroke='black' r='" + radius * 0.8 + "' cx='" + cx + "' cy='" + cy + "'/>";
                    xShift++;
                    if ((i + 1) % this.split === 0 && i > 0) {
                        yShift++;
                        xShift = 0;
                    }
                    total--;
                    if (total === 0) {
                        break;
                    }
                }
            }
        }

        svgData += "</svg></div>";
        return svgData;
    };
}
function NumberSet(min, max, condition, factor) {
    this.elements = [];
    this.description = "";
    for (var i = min; i <= max; i++) {
        switch (condition) {
            case "odd":
                if (i % 2 !== 0) {
                    this.elements.push(i);
                }
                this.description = "odd numbers";
                break;
            case "even":
                if (i % 2 === 0) {
                    this.elements.push(i);
                }
                this.description = "even numbers";
                break;
            case "prime":
                if (isPrime(i)) {
                    this.elements.push(i);
                }
                this.description = "prime numbers";
                break;
            case "square":
                if (isSquare(i)) {
                    this.elements.push(i);
                }
                this.description = "square numbers";
                break;
            case "factor":
                if (factor % i === 0 && i > 0) {
                    this.elements.push(i);
                }
                this.description = "factors of " + factor;
                break;
            case "multiple":
                if (i % factor === 0) {
                    this.elements.push(i);
                }
                this.description = "multiples of " + factor;
                break;
            default: {
                this.elements.push(i);
                this.description = "integers";
                break;
            }
        }
    }
    this.setString = "{" + this.elements.join(', ') + "}";
}
function Investment(principal, rate, years, simple) {
    this.p = principal;
    this.r = rate;
    this.y = years;
    this.m = roundError(1 + (this.r / 100));
    this.calc = this.p + "\\times" + this.m + "^{" + this.y + "}";
    this.final = (this.p * Math.pow(this.m, this.y)).toFixed(2);
    this.interest = (this.final - this.p).toFixed(2);
}
function RatioTable(r1, r2, r3, r4, r5, r6) {
    this.display = function () {
        var tableData = "<table class='ratioTable'>";
        if (r1) {
            tableData += "<tr>";
            for (var i = 0; i < r1.length; i++) {
                tableData += "<td>" + r1[i] + "</td>";
            }
            tableData += "</tr>";
        }
        if (r2) {
            tableData += "<tr>";
            for (var i = 0; i < r2.length; i++) {
                tableData += "<td>" + r2[i] + "</td>";
            }
            tableData += "</tr>";
        }
        if (r3) {
            tableData += "<tr>";
            for (var i = 0; i < r3.length; i++) {
                tableData += "<td>" + r3[i] + "</td>";
            }
            tableData += "</tr>";
        }
        if (r4) {
            tableData += "<tr>";
            for (var i = 0; i < r4.length; i++) {
                tableData += "<td>" + r4[i] + "</td>";
            }
            tableData += "</tr>";
        }
        if (r5) {
            tableData += "<tr>";
            for (var i = 0; i < r5.length; i++) {
                tableData += "<td>" + r5[i] + "</td>";
            }
            tableData += "</tr>";
        }
        if (r6) {
            tableData += "<tr>";
            for (var i = 0; i < r6.length; i++) {
                tableData += "<td>" + r6[i] + "</td>";
            }
            tableData += "</tr>";
        }
        tableData += "</table";
        return tableData;
    }
}
class NumberLine {
    constructor(start, end, steps) {
        if (start >= end || steps <= 0 || !Number.isInteger(steps)) {
            throw new Error("Invalid parameters: start must be less than end, and steps must be a positive integer.");
        }
        this.start = start;
        this.end = end;
        this.steps = steps;
        this.range = end - start;

        // Configuration for the *internal* coordinate system (viewBox)
        this.VIEWBOX_WIDTH = 400;
        this.VIEWBOX_HEIGHT = 100;
        this.LINE_Y = 50; 
        this.PADDING_X = 15;
        this.TICK_HEIGHT_MAJOR = 10;
        this.TICK_HEIGHT_MINOR = 5;
    }
    display() {
        // Use the VIEWBOX_WIDTH for internal scaling calculations
        const lineLength = this.VIEWBOX_WIDTH - 2 * this.PADDING_X; 
        const stepSize = this.range / this.steps;
        const tickIntervalPx = lineLength / this.steps;

        let svgContent = '';
        svgContent += `<line x1="${this.PADDING_X}" y1="${this.LINE_Y}" x2="${this.VIEWBOX_WIDTH - this.PADDING_X}" y2="${this.LINE_Y}" stroke="black" stroke-width="1"/>`;

        for (let i = 0; i <= this.steps; i++) {
            const x = this.PADDING_X + i * tickIntervalPx;
            const value = (this.start + i * stepSize);
            svgContent += `<line x1="${x}" y1="${this.LINE_Y - this.TICK_HEIGHT_MAJOR / 2}" x2="${x}" y2="${this.LINE_Y + this.TICK_HEIGHT_MAJOR / 2}" stroke="black" stroke-width="1"/>`;
            svgContent += `<text x="${x}" y="${this.LINE_Y + this.TICK_HEIGHT_MAJOR / 2 + 15}" text-anchor="middle" font-size="12" fill="black">${value}</text>`;
        }
        
        const svg = `<svg viewBox="0 0 ${this.VIEWBOX_WIDTH} ${this.VIEWBOX_HEIGHT}" xmlns="http://www.w3.org/2000/svg" role="img" style="display: block; width: 100%; height: auto;">
                    ${svgContent}
                </svg>`;
        return svg;
    }
}


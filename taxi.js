
let taxis = [
    { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 },
    { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 },
    { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 }
];


let requests = [ 
    { reqId: 1, position: 10, duration: 3, time: 0 },
    { reqId: 2, position: 3, duration: 4, time: 2 },
    { reqId: 3, position: 18, duration: 2, time: 4 },
    { reqId: 4, position: 7, duration: 5, time: 5 }
];

let totalRides = 0;
let waitingQueue = [];
let currentTime = 0;

function prochetaxi(request) {
    let availableTaxis = taxis.filter(t => t.available);
    if (availableTaxis.length === 0) return null;

    let a9rabtaxi = availableTaxis[0];
    let minDistance = Math.abs(a9rabtaxi.position - request.position);

    for (let taxi of availableTaxis) {
        let distance = Math.abs(taxi.position - request.position);
        if (distance < minDistance) {
            a9rabtaxi = taxi;
            minDistance = distance;
        }
    }

    return a9rabtaxi;
}

function assignTaxi(taxi, request) {
    taxi.available = false;
    taxi.timeRemaining = request.duration;
    taxi.totalRides += 1;
    taxi.destination = request.position;

    console.log(`Minute ${currentTime}: Request ${request.reqId} at position ${request.position} - Taxi ${taxi.id} assigned (distance: ${Math.abs(taxi.position - request.position)})`);
    totalRides++;
}


function menu() {
    
    do {
        console.log("=====menu====")
        console.log("1.aficher les taxi proche ")
        console.log("gére la durée de trajet ")
        choix=prompt("entrer un choix ")


        switch (choix) {
            case "1":
                let reqId = parseInt(prompt("Entrez l'ID de la requête (1 à 4):"));
                let request = requests.find(r => r.reqId === reqId);
                if (request) {
                    let taxi = prochetaxi(request);
                    if (taxi) {
                        console.log(`Taxi ${taxi.id} est le plus proche de la requête ${reqId}`);
                    } else {
                        console.log("Aucun taxi disponible.");
                    }
                } else {
                    console.log("Requête non trouvée.");
                }
                break;

            case "2":
                let reqId2 = parseInt(prompt("Entrez l'ID de la requête à assigner:"));
                let request2 = requests.find(r => r.reqId === reqId2);
                if (request2) {
                    let taxi2 = prochetaxi(request2);
                    if (taxi2) {
                        assignTaxi(taxi2, request2);
                    } else {
                        console.log("Aucun taxi disponible, requête mise en attente.");
                        waitingQueue.push(request2);
                    }
                } else {
                    console.log("Requête non trouvée.");
                }
                break;


        }
    } while (choix !== "4");
}

menu();
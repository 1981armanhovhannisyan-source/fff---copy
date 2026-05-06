// Linienverfolgung für Nezha Board
basic.forever(function () {
    // Wir lesen die Sensoren an Port J1
    // 0 bedeutet meistens 'Weiß', 1 bedeutet 'Schwarz'
    if (readTrackingSensor(TrackingPorts.J1, TrackingPins.Pin1) == 0 &&
        readTrackingSensor(TrackingPorts.J1, TrackingPins.Pin2) == 0) {

        // Geradeaus: Beide Motoren an M1 und M2
        setMotorSpeed(MotorList.M1, 30);
        setMotorSpeed(MotorList.M2, 30);

    } else if (readTrackingSensor(TrackingPorts.J1, TrackingPins.Pin1) == 1) {

        // Links korrigieren: Linker Motor langsamer oder Stopp
        setMotorSpeed(MotorList.M1, 0);
        setMotorSpeed(MotorList.M2, 30);

    } else if (readTrackingSensor(TrackingPorts.J1, TrackingPins.Pin2) == 1) {

        // Rechts korrigieren: Rechter Motor langsamer oder Stopp
        setMotorSpeed(MotorList.M1, 30);
        setMotorSpeed(MotorList.M2, 0);

    } else {
        // Fallback: Beide auf Schwarz oder Fehler -> Stopp
        stopAllMotors();
    }
});basic.forever(function () {
	
})

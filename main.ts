// When powered up, scroll text "Hello" across the LED display.
let Soil_Moisture = 0
basic.showString("Hello!")
basic.forever(function () {
    // Set variable 'Soil Moisture' to get analog value of pin P2.
    // Notes: Maker Soil Moisture Sensor is connected to port P2.
    Soil_Moisture = pins.analogReadPin(AnalogReadWritePin.P2)
    // If Button A is pressed, show the current value for variable 'Soil Moisture'.
    if (input.buttonIsPressed(Button.A)) {
    	
    }
})

export interface Component {
    id: string;
    category: string;
    name: string;
    model: string;
    function: string;
    quantity: number;
    unitPrice: number;
    image: string;
}

export const componentsData: Component[] = [
    {
        id: "main-controller",
        category: "Main Controller",
        name: "ESP32-S3 DevKit",
        model: "ESP32-S3-WROOM-1 N16R8",
        function: "Main processing unit with WiFi/Bluetooth capabilities, handles system logic and sensors.",
        quantity: 1,
        unitPrice: 1750,
        image: "/images/components/esp32s3.jpg"
    },
    {
        id: "computer-vision",
        category: "Computer Vision",
        name: "ESP32-CAM",
        model: "OV2640",
        function: "Camera module for visual processing and facial recognition tasks.",
        quantity: 1,
        unitPrice: 950,
        image: "/images/components/esp32cam.jpg"
    },
    {
        id: "audio-input",
        category: "Audio Input",
        name: "INMP441 / SPH0645",
        model: "I2S Microphone",
        function: "Digital MEMS microphone for high-quality audio input and voice commands.",
        quantity: 1,
        unitPrice: 350,
        image: "/images/components/microphone.jpg"
    },
    {
        id: "audio-output-amp",
        category: "Audio Output",
        name: "MAX98357A",
        model: "I2S Audio Amplifier",
        function: "Class D amplifier to convert I2S audio data to speaker signals.",
        quantity: 1,
        unitPrice: 450,
        image: "/images/components/amplifier.jpg"
    },
    {
        id: "audio-output-speaker",
        category: "Audio Output",
        name: "4Ω / 3–5W Mini Speaker",
        model: "Mini Speaker",
        function: "Audio output device for voice responses and sound effects.",
        quantity: 1,
        unitPrice: 180,
        image: "/images/components/speaker.jpg"
    },
    {
        id: "visual-expression",
        category: "Visual Expression",
        name: "0.96” SSD1306 OLED",
        model: "I2C OLED Display",
        function: "Display for showing status, expressions, or debugging information.",
        quantity: 1,
        unitPrice: 290,
        image: "/images/components/oled.jpg"
    },
    {
        id: "locomotion",
        category: "Locomotion",
        name: "N20 DC Gear Motors",
        model: "N20 (2×)",
        function: "Compact motors for robot movement and drive system.",
        quantity: 2,
        unitPrice: 350,
        image: "/images/components/n20_motor.jpg"
    },
    {
        id: "motor-control",
        category: "Motor Control",
        name: "TB6612FNG / DRV8833",
        model: "Dual Motor Driver",
        function: "Controls speed and direction of DC motors using PWM signals.",
        quantity: 1,
        unitPrice: 250,
        image: "/images/components/motor_driver.jpg"
    },
    {
        id: "gesture-control",
        category: "Gesture Control",
        name: "SG90 / MG90S Servo Motor",
        model: "Micro Servo",
        function: "Actuator for precise movements like head tilt or arm gestures.",
        quantity: 1,
        unitPrice: 210,
        image: "/images/components/servo.jpg"
    },
    {
        id: "proximity-sensing",
        category: "Proximity Sensing",
        name: "HC-SR04 / JSN-SR04T",
        model: "Ultrasonic Sensor",
        function: "Measures distance to objects for obstacle avoidance.",
        quantity: 1,
        unitPrice: 110,
        image: "/images/components/ultrasonic.jpg"
    },
    {
        id: "interaction-input",
        category: "Interaction Input",
        name: "TTP223 / ESP32 Capacitive Pin",
        model: "Capacitive Touch",
        function: "Provides touch-sensitive input for user interaction.",
        quantity: 1,
        unitPrice: 40,
        image: "/images/components/touch_sensor.jpg"
    },
    {
        id: "power-source",
        category: "Power Source",
        name: "18650 Li-ion / Li-Po Battery Pack",
        model: "3.7V Battery",
        function: "Main power reservoir for untethered robot operation.",
        quantity: 1,
        unitPrice: 450,
        image: "/images/components/battery.jpg"
    },
    {
        id: "power-management",
        category: "Power Management",
        name: "TP4056 / BMS Charging Module",
        model: "Charging & Protection",
        function: "Manages battery charging and provides safety protections.",
        quantity: 1,
        unitPrice: 80,
        image: "/images/components/bms.jpg"
    },
    {
        id: "power-regulation",
        category: "Power Regulation",
        name: "5V / 3.3V DC-DC Buck Converter",
        model: "Voltage Regulator",
        function: "Regulates battery voltage to stable 5V and 3.3V for electronics.",
        quantity: 1,
        unitPrice: 150,
        image: "/images/components/buck_converter.jpg"
    }
];

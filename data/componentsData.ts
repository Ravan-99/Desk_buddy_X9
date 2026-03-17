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
        id: "head-controller",
        category: "Main Controllers",
        name: "Seeed Studio XIAO ESP32-S3 Sense",
        model: "ESP32-S3 Sense (Head Controller + Camera)",
        function: "Main vision-enabled controller managing head logic and camera input.",
        quantity: 1,
        unitPrice: 4190,
        image: "/images/components/xiao_esp32_s3_sense.jpg"
    },
    {
        id: "nano-controller",
        category: "Main Controllers",
        name: "Waveshare ESP32-S3-Nano Development board",
        model: "ESP32-S3-Nano",
        function: "Development board for motor control, sensor integration, and system logic.",
        quantity: 1,
        unitPrice: 1850,
        image: "/images/components/placeholder.jpg"
    },
    {
        id: "oled-display",
        category: "Interaction & Feedback",
        name: "1.3-inch I2C OLED Display",
        model: "SH1106 / SSD1306",
        function: "Displays status information, facial expressions, and debugging data.",
        quantity: 1,
        unitPrice: 450,
        image: "/images/components/oled_1.3.jpg"
    },
    {
        id: "tof-sensor",
        category: "Vision & Sensors",
        name: "VL53L0X Time-of-Flight (ToF) Sensors",
        model: "VL53L0X",
        function: "Precision distance sensing using laser-based Time-of-Flight technology.",
        quantity: 2,
        unitPrice: 650,
        image: "/images/components/vl53l0x.jpg"
    },
    {
        id: "motor-driver",
        category: "Motion System",
        name: "TB6612FNG Dual Motor Driver",
        model: "TB6612FNG",
        function: "High-efficiency motor driver for controlling locomotion motors.",
        quantity: 1,
        unitPrice: 250,
        image: "/images/components/motor_driver.jpg"
    },
    {
        id: "gear-motors",
        category: "Motion System",
        name: "N20 Micro Gear Motors",
        model: "6V, 200–300 RPM",
        function: "Reliable power delivery for track-based robot movement.",
        quantity: 2,
        unitPrice: 350,
        image: "/images/components/n20_motor.jpg"
    },
    {
        id: "ultrasonic-sensor",
        category: "Vision & Sensors",
        name: "US-100 Ultrasonic Distance Sensor",
        model: "US-100",
        function: "Obstacle detection and distance measurement with temperature compensation.",
        quantity: 1,
        unitPrice: 490,
        image: "/images/components/us100.jpg"
    },
    {
        id: "lipo-battery",
        category: "Power System",
        name: "3.7V LiPo Battery",
        model: "800mAh – 1200mAh",
        function: "Main high-density power storage for the robotics platform.",
        quantity: 1,
        unitPrice: 850,
        image: "/images/components/lipo_battery.jpg"
    },
    {
        id: "charging-module",
        category: "Power System",
        name: "TP4056 Charging Module",
        model: "TP4056 with Protection",
        function: "Safe battery charging and discharge protection system.",
        quantity: 1,
        unitPrice: 80,
        image: "/images/components/tp4056.jpg"
    },
    {
        id: "boost-converter",
        category: "Power System",
        name: "MT3608 DC-DC Boost Converter",
        model: "MT3608",
        function: "Steps up battery voltage to required 5V for major components.",
        quantity: 1,
        unitPrice: 120,
        image: "/images/components/mt3608.jpg"
    },
    {
        id: "touch-sensors",
        category: "Interaction & Feedback",
        name: "Copper Foil Tape Pieces",
        model: "Capacitive Touch Sensors",
        function: "Conductive tape used as electrodes for touch-sensitive interaction.",
        quantity: 3,
        unitPrice: 50,
        image: "/images/components/copper_tape.jpg"
    },
    {
        id: "audio-amplifier",
        category: "Interaction & Feedback",
        name: "MAX98357A I2S DAC Class D Mono Amplifier Module",
        model: "MAX98357A",
        function: "I2S digital audio amplifier for high-quality sound output.",
        quantity: 1,
        unitPrice: 450,
        image: "/images/components/placeholder.jpg"
    },
    {
        id: "speaker",
        category: "Interaction & Feedback",
        name: "3W 8Ω Speaker",
        model: "3W 8Ω",
        function: "Audio playback for interactions and sound effects.",
        quantity: 1,
        unitPrice: 250,
        image: "/images/components/placeholder.jpg"
    },
    {
        id: "chassis-kit",
        category: "Mechanical Structure",
        name: "SMARS 3D Printed Chassis & Track Kit",
        model: "SMARS v1",
        function: "Modulal structural frame and locomotion assembly.",
        quantity: 1,
        unitPrice: 1500,
        image: "/images/components/smars_chassis.jpg"
    },
    {
        id: "jumper-wires",
        category: "Wiring & Connectivity",
        name: "Set Silicone Jumper Wires",
        model: "Silicone Insulated",
        function: "High-flexibility connections for wiring components.",
        quantity: 1,
        unitPrice: 200,
        image: "/images/components/jumper_wires.jpg"
    }
];

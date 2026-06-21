"""Pure gear-ratio functions. No FastAPI/Pydantic imports."""


def calculate_gear_ratio(driver_teeth: float, driven_teeth: float, input_rpm: float) -> dict:
    ratio = driven_teeth / driver_teeth
    output_rpm = input_rpm / ratio
    return {
        "gear_ratio": ratio,
        "output_rpm": output_rpm,
        "mechanical_advantage": ratio,
    }

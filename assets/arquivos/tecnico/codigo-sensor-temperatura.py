# Exemplo de leitura de sensor de temperatura (DHT22) com Arduino/ESP32.
# Arquivo de exemplo - substitua pelo codigo real do seu projeto.

import time

def ler_temperatura():
    # aqui entraria a leitura real do sensor
    return 24.5

while True:
    temperatura = ler_temperatura()
    print(f"Temperatura atual: {temperatura} C")
    time.sleep(2)
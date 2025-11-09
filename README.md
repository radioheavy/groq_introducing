# Groq API Türkçe Dökümantasyonu 🇹🇷

## 🚀 Hızlı Başlangıç

Groq, ultra hızlı yapay zekâ modelleri sunan bir API platformudur. Bu dökümantasyon, Türk geliştiriciler için hazırlanmıştır.

### API Key Alma
1. [Groq Console](https://console.groq.com)'a gidin
2. Ücretsiz hesap oluşturun
3. API key'inizi alın

### Kurulum

```bash
# Environment variable olarak ayarlayın
export GROQ_API_KEY="YOUR_API_KEY_HERE"
```

## 📋 Kullanılabilir Modeller

| Model | Açıklama | Maksimum Token |
|-------|----------|----------------|
| `llama-3.3-70b-versatile` | En güçlü model | 128K |
| `llama-3.1-8b-instant` | Hızlı ve ekonomik | 131K |
| `gemma2-9b-it` | Google'ın modeli | 8K |
| `whisper-large-v3` | Ses transkripsiyonu | - |

## 💬 Chat/Completion API

### Temel Kullanım

#### cURL ile:
```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -d '{
    "model": "llama-3.3-70b-versatile",
    "messages": [
      {"role": "user", "content": "Merhaba, nasılsın?"}
    ]
  }'
```

#### Python ile:
```python
import os
from groq import Groq

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[
        {"role": "user", "content": "Türkçe şiir yaz"}
    ]
)

print(response.choices[0].message.content)
```

#### JavaScript ile:
```javascript
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: "JavaScript nedir?" }],
    model: "llama-3.1-8b-instant",
  });
  
  console.log(completion.choices[0].message.content);
}

main();
```

### Gelişmiş Parametreler

```python
response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[
        {"role": "system", "content": "Sen yardımcı bir asistansın"},
        {"role": "user", "content": "Python list comprehension nedir?"}
    ],
    temperature=0.7,  # 0-2 arası, yaratıcılık seviyesi
    max_tokens=1000,  # Maksimum token sayısı
    stream=True       # Akışlı yanıt
)
```

## 🎤 Audio API'leri

### 1. Ses Transkripsiyonu (Türkçe)

#### Ses dosyasını metne çevirme:
```bash
# Türkçe ses dosyasını transkribe et
curl https://api.groq.com/openai/v1/audio/transcriptions \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: multipart/form-data" \
  -F file="@turkce_konusma.wav" \
  -F model="whisper-large-v3" \
  -F language="tr"
```

#### Python örneği:
```python
import os
from groq import Groq

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

with open("turkce_konusma.wav", "rb") as file:
    transcription = client.audio.transcriptions.create(
        file=("turkce_konusma.wav", file.read()),
        model="whisper-large-v3",
        language="tr",
        response_format="json"
    )
    
print("Transkripsiyon:", transcription.text)
```

### 2. Ses Çevirisi (Türkçe → İngilizce)

```python
translation = client.audio.translations.create(
    file=("turkce_konusma.wav", open("turkce_konusma.wav", "rb").read()),
    model="whisper-large-v3"
)

print("İngilizce çeviri:", translation.text)
```

### 3. Metinden Konuşma (TTS)

```bash
curl https://api.groq.com/openai/v1/audio/speech \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "playai-tts",
    "input": "Merhaba, ben yapay zekâ asistanınım",
    "voice": "Fritz-PlayAI",
    "response_format": "mp3"
  }' > konusma.mp3
```

## 📁 Files API

### Dosya Yükleme

```python
# Batch işlemleri için JSONL dosyası yükleme
with open("istekler.jsonl", "rb") as file:
    uploaded_file = client.files.create(
        file=("istekler.jsonl", file.read()),
        purpose="batch"
    )

print("Dosya ID:", uploaded_file.id)
```

### Dosya Listeleme

```python
files = client.files.list()
for file in files.data:
    print(f"{file.filename} - {file.id}")
```

## 📊 Batch API

### Toplu İşlem Oluşturma

```python
# Önce dosya yükle
batch = client.batches.create(
    input_file_id="file_123abc",
    endpoint="/v1/chat/completions",
    completion_window="24h"
)

print("Batch ID:", batch.id)
print("Durum:", batch.status)
```

### Batch Durumu Kontrolü

```python
batch_status = client.batches.retrieve("batch_123abc")
print(f"İşlem durumu: {batch_status.status}")
print(f"Toplam istek: {batch_status.request_counts.total}")
```

## 🎯 Fine-Tuning (Beta)

⚠️ **UYARI**: Fine-tuning servisi şu anda kapalı beta aşamasındadır. Kullanmak için [Groq ile iletişime geçmeniz](https://groq.com/contact) gerekebilir.

### Fine-Tuning Listeleme
```bash
curl https://api.groq.com/v1/fine_tunings \
  -H "Authorization: Bearer $GROQ_API_KEY"
```

### Yeni Fine-Tuning Oluşturma
```python
fine_tuning = client.fine_tunings.create(
    input_file_id="file_abc123",  # Eğitim veriniz
    name="turkce-musteri-destek",
    type="lora",
    base_model="llama-3.1-8b-instant"
)
```

## 🔧 Hızlı Başlangıç Rehberi

### 1. Kurulum (Python)
```bash
pip install groq
```

### 2. İlk Test
```python
import os
from groq import Groq

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

response = client.chat.completions.create(
    model="llama-3.1-8b-instant",
    messages=[{"role": "user", "content": "Merhaba Türkiye!"}]
)

print(response.choices[0].message.content)
```

### 3. Türkçe Örnekler

#### Yazı Yazma
```python
response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[{
        "role": "user", 
        "content": "Türkiye'de yazılım sektörü hakkında 3 paragraflık bir yazı yaz"
    }]
)
```

#### Kod Açıklama
```python
response = client.chat.completions.create(
    model="llama-3.1-8b-instant",
    messages=[{
        "role": "user", 
        "content": "Aşağıdaki Python kodunu açıkla:\n\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)"
    }]
)
```

## ❓ Sık Sorulan Sorular

### Q: Ücretsiz kullanım limitleri nedir?
A: Günlük 10.000 token ücretsizdir. Detaylı bilgi için [fiyatlandırma sayfasına](https://console.groq.com/usage) bakın.

### Q: Türkçe destek var mı?
A: Evet! Tüm modeller Türkçe'yi destekler. Whisper modeli Türkçe ses tanıma için optimize edilmiştir.

### Q: API key'imi nasıl güvende tutarım?
A: API key'inizi environment variable olarak saklayın, kod içinde hardcode etmeyin.

### Q: Rate limitler nedir?
A: Ücretsiz planda dakikada 30 istek limiti vardır.

## 📞 Destek

- [Resmi Dokümantasyon](https://console.groq.com/docs)
- [Discord Topluluğu](https://discord.gg/groq)
- [GitHub Tartışmalar](https://github.com/groq/groq-python/discussions)

## 🎯 Örnek Projeler

### 1. Türkçe Chatbot
```python
# Basit Türkçe chatbot
def turkce_chatbot():
    while True:
        kullanici_girdi = input("Siz: ")
        if kullanici_girdi.lower() == 'çık':
            break
            
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": kullanici_girdi}]
        )
        
        print("Bot:", response.choices[0].message.content)
```

### 2. Sesli Asistan
```python
# Türkçe sesli asistan örneği
def sesli_asistan():
    # 1. Kullanıcıdan ses al
    # 2. Whisper ile transkribe et
    # 3. Groq ile yanıt üret
    # 4. TTS ile sesli yanıt ver
    pass
```

## 📝 Lisans

Bu dökümantasyon MIT lisansı altında sunulmuştur. Groq API kullanımı [Groq'un hizmet şartlarına](https://console.groq.com/terms) tabidir.

---

**💡 İpucu**: Bu dökümantasyonu geliştirmek için pull request'lerinizi bekliyoruz!

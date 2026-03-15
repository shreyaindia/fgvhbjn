import openai

# Initialize the client
client = openai.OpenAI(api_key="YOUR_API_KEY")

def generate_mom(audio_file_path):
    # 1. Transcribe the audio
    print("Transcribing audio...")
    with open(audio_file_path, "rb") as audio_file:
        transcript = client.audio.transcriptions.create(
            model="whisper-1", 
            file=audio_file
        )
    
    meeting_text = transcript.text

    # 2. Generate the Minutes of Meeting
    print("Generating MOM...")
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a professional project manager. Summarize the following meeting transcript into a formal MOM format."},
            {"role": "user", "content": f"Please provide the MOM with: 1. Participants (if mentioned), 2. Key Discussion Points, 3. Decisions Made, and 4. Action Items with owners.\n\nTranscript: {meeting_text}"}
        ]
    )

    return response.choices[0].message.content

# Usage
# result = generate_mom("meeting_recording.mp3")
# print(result)
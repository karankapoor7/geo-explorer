import AVFoundation

/// Reads words aloud with the built-in iOS voices, which work offline.
final class Speaker {
    static let shared = Speaker()

    /// 0 is slowest, 1 is fastest. Kids do best a little slower than normal.
    var rate: Float = 0.42

    private let synthesizer = AVSpeechSynthesizer()

    private init() {
        // Play speech even when the ring/silent switch is on silent.
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
    }

    func speak(_ text: String, language: String = "en-US") {
        speak([(text, language)])
    }

    /// Speaks several phrases in a row, each in its own voice.
    func speak(_ parts: [(text: String, language: String)]) {
        if synthesizer.isSpeaking {
            synthesizer.stopSpeaking(at: .immediate)
        }
        for part in parts {
            let utterance = AVSpeechUtterance(string: part.text)
            utterance.rate = rate
            utterance.pitchMultiplier = 1.1
            utterance.voice = AVSpeechSynthesisVoice(language: part.language)
                ?? AVSpeechSynthesisVoice(language: "en-US")
            synthesizer.speak(utterance)
        }
    }

    func stop() {
        synthesizer.stopSpeaking(at: .immediate)
    }
}

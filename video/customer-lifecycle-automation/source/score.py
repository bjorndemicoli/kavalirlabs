"""Render the original instrumental score as a stereo PCM WAV."""
from array import array
from math import ceil, exp, pi, sin, sqrt
from pathlib import Path
import sys
import wave

RATE = 44_100
BEAT = 0.60


def write_score(path, duration):
    samples = int(duration * RATE)
    left = array("f", [0]) * samples
    right = array("f", [0]) * samples

    def add_note(start, length, midi, level, pan=0, kind="keys"):
        offset = round(start * RATE)
        count = min(round(length * RATE), samples - offset)
        frequency = 440 * 2 ** ((midi - 69) / 12)
        phase_step = 2 * pi * frequency / RATE
        left_gain = level * sqrt((1 - pan) / 2)
        right_gain = level * sqrt((1 + pan) / 2)
        tail = 0.68 if kind == "pad" else 0.19
        attack = {"pad": 0.42, "keys": 0.019, "bass": 0.055, "accent": 0.018}[kind]
        for index in range(count):
            seconds = index / RATE
            phase = phase_step * index
            envelope = min(1.0, seconds / attack, (length - seconds) / tail)
            if kind == "pad":
                tone = sin(phase) * 0.68 + sin(phase * 1.003) * 0.26 + sin(2 * phase) * 0.06
            elif kind == "bass":
                tone = (sin(phase) + 0.12 * sin(2 * phase)) * exp(-2.6 * seconds)
            elif kind == "accent":
                tone = (sin(phase) + 0.17 * sin(2.03 * phase)) * exp(-5.5 * seconds)
            else:
                tone = (sin(phase) + 0.26 * sin(2 * phase) + 0.07 * sin(3.01 * phase)) * exp(-3.7 * seconds)
            sample = envelope * tone
            left[offset + index] += sample * left_gain
            right[offset + index] += sample * right_gain

    # D minor, B-flat, F and C with open-voiced extensions.
    chords = [(50, (57, 60, 64, 65)), (46, (57, 60, 62, 65)),
              (53, (57, 60, 65, 67)), (48, (55, 60, 62, 64))]
    for bar in range(ceil(duration / (4 * BEAT))):
        bar_start = bar * 4 * BEAT
        bass, chord = chords[bar % len(chords)]
        quieter = 0.78 if 12.0 < bar_start < 16.0 else 1.0
        for index, note in enumerate(chord):
            add_note(bar_start, 2.85, note, 0.011 * quieter, (index - 1.5) * 0.38, "pad")
        for beat, note in [(0.0, bass), (2.5, bass + 12)]:
            add_note(bar_start + BEAT * beat, 1.13, note, 0.035 * quieter, kind="bass")
        for beat, note_index, pan in [(0.50, 1, -0.38), (1.50, 3, 0.35), (2.25, 2, 0.18), (3.25, 0, -0.21)]:
            start = bar_start + BEAT * beat
            note = chord[note_index] + 12
            add_note(start, 0.72, note, 0.043 * quieter, pan)
            add_note(start + 0.21, 0.62, note, 0.009 * quieter, -pan)

    for start, note in [(1.48, 76), (8.67, 81), (15.72, 79), (24.73, 76),
                        (26.78, 81), (30.4, 79)]:
        add_note(start, 0.70, note, 0.020, 0.18, "accent")

    pcm = array("h")
    for index, (sample_left, sample_right) in enumerate(zip(left, right)):
        time = index / RATE
        fade = min(1, time / 0.48, (duration - time) / 1.30)
        pcm.append(round(sample_left * fade * 32767))
        pcm.append(round(sample_right * fade * 32767))
    if sys.byteorder != "little":
        pcm.byteswap()
    with wave.open(str(path), "wb") as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(RATE)
        output.writeframes(pcm.tobytes())


if __name__ == "__main__":
    write_score(Path(sys.argv[1]), float(sys.argv[2]))

basic.forever(function () {
    music.play(music.stringPlayable("A A - - A A B A ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("A A - - A G F F ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F C C - - C D ", 120), music.PlaybackMode.UntilDone)
})

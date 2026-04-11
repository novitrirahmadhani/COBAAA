function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5mhjd5pZa4k":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="backsound.mp3";
audio.load();
audio.play();
audio.volume=0.5
}


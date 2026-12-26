let audio
export function unlock(){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}
export function sound(type){
 if(!audio)return
 const start=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain()
 const f={pickup:412,star:990,deliver:655,upgrade:510,gust:228,discover:350,hint:144}[type]
 osc.type='sine';osc.frequency.setValueAtTime(f,start);osc.frequency.exponentialRampToValueAtTime(f*1.7,start+.17)
 gain.gain.setValueAtTime(.001,start);gain.gain.exponentialRampToValueAtTime(.12,start+.02);gain.gain.exponentialRampToValueAtTime(.001,start+.42)
 osc.connect(gain).connect(audio.destination);osc.start();osc.stop(start+.43)
}

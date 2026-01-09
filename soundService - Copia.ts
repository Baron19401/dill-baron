
class SoundService {
  private static instance: SoundService;
  private bgMusic: HTMLAudioElement | null = null;
  private isMuted: boolean = true;
  private initialized: boolean = false;

  private sfx = {
    hover: new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'),
    click: new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'),
    chef: new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'),
  };

  private constructor() {
    this.sfx.hover.volume = 0.1;
    this.sfx.click.volume = 0.2;
    this.sfx.chef.volume = 0.15;
  }

  static getInstance() {
    if (!SoundService.instance) {
      SoundService.instance = new SoundService();
    }
    return SoundService.instance;
  }

  init() {
    if (this.initialized) return;
    
    this.bgMusic = new Audio('https://cdn.pixabay.com/audio/2022/02/22/audio_d0c6ff1101.mp3'); // Soft Jazz/Lounge
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.25;
    this.initialized = true;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.bgMusic) {
      if (this.isMuted) {
        this.bgMusic.pause();
      } else {
        this.bgMusic.play().catch(e => console.log("Autoplay blocked until interaction"));
      }
    }
    return this.isMuted;
  }

  playSFX(type: keyof typeof this.sfx) {
    if (this.isMuted) return;
    const sound = this.sfx[type];
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }

  getMuteStatus() {
    return this.isMuted;
  }
}

export const soundService = SoundService.getInstance();

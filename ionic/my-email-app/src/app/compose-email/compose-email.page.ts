import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonItem, IonLabel, IonCardTitle, IonCard, IonCardHeader, IonCardContent } from '@ionic/angular/standalone';
import { EmailComposer } from 'capacitor-email-composer';
import { NativeSettings, AndroidSettings, IOSSettings } from 'capacitor-native-settings';
import { Capacitor } from '@capacitor/core';
import { NotificationService } from '../services/notification.service';
import { SmsManager } from '@byteowls/capacitor-sms';
import { CallNumber } from 'capacitor-call-number';
import { Contacts } from '@capacitor-community/contacts';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Share } from '@capacitor/share';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { StreamingMedia, StreamingVideoOptions, StreamingAudioOptions } from '@awesome-cordova-plugins/streaming-media/ngx';

@Component({
  selector: 'app-compose-email',
  templateUrl: './compose-email.page.html',
  styleUrls: ['./compose-email.page.scss'],
  standalone: true,
  providers: [StreamingMedia],
  imports: [IonLabel, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ReactiveFormsModule]
})
export class ComposeEmailPage implements OnInit {
  emailForm!: FormGroup;
  smsNumber: string = '';
  smsText:   string = '';
  callNumber = '';
  photo: string | undefined;
  fileContent: string | Blob = '';
  ngOnInit(): void {
  }
  constructor(private notif: NotificationService, private streamingMedia: StreamingMedia){
    this.notif.addListener((n) => {
      console.log('Tapped notification:', n);
    });
  }
  async sendEmail() {
    await EmailComposer.open({
      to: ['mostafa.moharram.95@gmail.com'],
      cc: [],
      bcc: [],
      subject: 'Hello!',
      body: 'This is a test 💌',
      isHtml: false,
      attachments: []
    });
  }
  async openNativeSettings() {
    if (Capacitor.getPlatform() === 'android') {
      await NativeSettings.openAndroid({
        option: AndroidSettings.Bluetooth
      });
    }
    else if (Capacitor.getPlatform() === 'ios') {
      await NativeSettings.openIOS({
        option: IOSSettings.App
      });
    }
    else {
      console.warn('Native settings not supported on web');
    }
  }
  async notifyNow() {
    // schedule 5 seconds from now
    await this.notif.scheduleNotification(
      1,
      'Hello!',
      'This fired 5 seconds after tapping.',
      new Date(new Date().getTime() + 5_000)
    );
  }
  async notifyScheduled() {
    // schedule every day at 9:00 AM
    const tomorrow9 = new Date();
    tomorrow9.setDate(tomorrow9.getDate() + 1);
    tomorrow9.setHours(9, 0, 0, 0);

    await this.notif.scheduleNotification(
      2,
      'Daily Check-In',
      'Remember to review your tasks.',
      tomorrow9
    );
    // Note: For repeating notifications use `schedule: { every: 'day', ... }`
  }
  async sendSms(numbers: string[], text: string) {
    try {
      await SmsManager.send({ numbers, text });
      console.log('SMS composer opened');
    } catch (err) {
      console.error('SMS send error', err);
    }
  }
  async call(number: string) {
    await CallNumber.call({
      number: number,
      bypassAppChooser: true
    });
  }
  async takePhoto() {
    try {
      const image: Photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });
      this.photo = image.webPath!;
    } catch (error) {
      console.error('Camera error', error);
    }
  }
  async share() {
    await Share.share({
      title: 'Check out this cool link',
      text:  'Here’s some text to share',
      url:   'https://example.com',
      dialogTitle: 'Share with…'
    });
  }
  async writeFile() {
    await Filesystem.writeFile({
      path:      'myfile.txt',
      data:      'Hello from Ionic!',
      directory: Directory.Documents,
      encoding:  Encoding.UTF8
    });
  }
  async readFile() {
    const contents = await Filesystem.readFile({
      path:      'myfile.txt',
      directory: Directory.Documents,
      encoding:  Encoding.UTF8
    });
    this.fileContent = contents.data;
    console.log('Read successful:', this.fileContent);
  }
   playVideo() {
    const options: StreamingVideoOptions = {
      successCallback: () => console.log('Video played'),
      errorCallback:   (e: any) => console.error('Error streaming video', e),
      orientation:     'landscape',
      shouldAutoClose: true,
      controls:        true
    };
    this.streamingMedia.playVideo(
      'https://path.to/your/video.mp4',
      options
    );
  }
  playAudio() {
    const options: StreamingAudioOptions = {
      successCallback: () => console.log('Audio played'),
      errorCallback:   (e: any) => console.error('Error streaming audio', e),
      initFullscreen:  false
    };
    this.streamingMedia.playAudio(
      'https://path.to/your/audio.mp3',
      options
    );
  }
}

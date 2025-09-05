import { Component } from '@angular/core';
import { Song } from './models/song';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
   constructor(public http : HttpClient){}
  artistName : string = "";
  genre : string = "";

  similarArtists : string[] = [];
  topSongs : Song[] = [];

  async getSimilarArtists() {
    const apiKey = '9a8a3facebbccaf363bb9fd68fa37abf'; // Replace with your actual API key
    const url = `http://ws.audioscrobbler.com/2.0/?method=artist.getsimilar&artist=${this.artistName}&api_key=${apiKey}&format=json`;
    const x : any = await lastValueFrom(this.http.get<any>(url));
    console.log(x)
    try {
      const response: any = await lastValueFrom(this.http.get<any>(url));
      this.similarArtists = response.similarartists.artist.map((artist: any) => artist.name);
    } catch (error) {
      this.similarArtists = ['Erreur'];
    }
  }


  async getTopSongs(){
    const apiKey = '9a8a3facebbccaf363bb9fd68fa37abf'; // Replace with your actual API key
    const url = `http://ws.audioscrobbler.com/2.0/?method=tag.gettoptracks&tag=${this.genre}&api_key=${apiKey}&format=json`;
    const x : any = await lastValueFrom(this.http.get<any>(url));
    console.log(x)
    try {
      const response: any = await lastValueFrom(this.http.get<any>(url));
      const tracks  = response.tracks.track
      this.topSongs = tracks.map((track: any) => {return new Song(track.name, track.artist.name, track.duration)})
      } catch (error) {
      this.similarArtists = ['Erreur'];
    }
  }

}

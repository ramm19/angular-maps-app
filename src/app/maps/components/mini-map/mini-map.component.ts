import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { environment } from '../../../../environments/environment';
import mapboxgl, { LngLatLike } from 'mapbox-gl';

mapboxgl.accessToken = environment.googleMapsKey;
// width 100% height 260

@Component({
  selector: 'app-mini-map',
  imports: [],
  templateUrl: './mini-map.component.html',
  styles: ``,
})
export class MiniMapComponent implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map|null>(null);
  lngLat = input.required<LngLatLike>();
  zoom = input<number>(14);
  
  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout( resolve, 80));

    const element = this.divElement()!.nativeElement;

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: this.lngLat(), // starting position [lng, lat]
      zoom: this.zoom(), // starting zoom
      interactive: false,
      pitch: 30
    });

    const marker = new mapboxgl.Marker({
      color: 'red'
    })
    .setLngLat(this.lngLat())
    .addTo(map);

    this.map.set(map);
  }
}

import {Component, signal} from '@angular/core';
import { MyRSocketClient } from '../../service/MyRSocketClient';


@Component({
  selector: 'app-price',
  imports: [],
  standalone: true,
  templateUrl: './price.html',
  styleUrl: './price.css',
})
export class Price {
  hello_strs= signal<string[]>([]);
  myRSocketClient: MyRSocketClient;

  constructor() {
    this.myRSocketClient = new MyRSocketClient(this.hello_strs);
    this.myRSocketClient.subscribe();
  }
}

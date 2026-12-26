import { Component, OnInit } from '@angular/core';
import { Ipost } from '../models/postinter.';
import { postService } from '../services/post.service';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {

  constructor(
     private __servicedata:postService
  ) { }

  postArr: Array<Ipost> = []

  // private __servicedata: postService = new postService()
  ngOnInit(): void {

    this.postArr=this.__servicedata.postArr
  }

}

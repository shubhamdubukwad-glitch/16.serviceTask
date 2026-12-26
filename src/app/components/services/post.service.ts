import { Injectable } from "@angular/core";
import { Ipost } from "../models/postinter.";

@Injectable({
  providedIn:'root',
})

export class postService{
    postArr:Array<Ipost> = [
  {
    userId: 1,
    id: 1,
    title: "Introduction to JavaScript",
    body: "JavaScript is a programming language used to create dynamic and interactive websites."
  },
  {
    userId: 1,
    id: 2,
    title: "Learn HTML Basics",
    body: "HTML is used to create the structure of web pages using different tags and elements."
  },
  {
    userId: 1,
    id: 3,
    title: "CSS Styling Guide",
    body: "CSS is used to style web pages with colors, fonts, layouts and animations."
  },
  {
    userId: 1,
    id: 4,
    title: "Introduction to Angular",
    body: "Angular is a TypeScript framework used to build dynamic single page applications."
  },
  {
    userId: 2,
    id: 5,
    title: "Learn Bootstrap",
    body: "Bootstrap is a CSS framework used to create responsive and mobile friendly websites."
  }
];


fetchPost():Array<Ipost>{
  //here is api call= and they giev the postArray data...
    return this.postArr
}

AddPost(post:Ipost){
 this.postArr.unshift(post)
 console.log(this.postArr)
}

onRemovePost(id:number){
 let RemoveIndex=this.postArr.findIndex(t=>t.id===id)
 this.postArr.splice(RemoveIndex,1)
}

}
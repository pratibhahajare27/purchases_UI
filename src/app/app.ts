import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard_demo');
  // chartOptions = {
  //   title: {
  //     text: "Monthly Sales Data"
  //   },
  //   theme: "light2",
  //   animationEnabled: true,
  //   exportEnabled: true,
  //   axisY: {
  //     includeZero: true,

  //   },
  //   data: [{
  //     type: "column",

  //     color: "#01b8aa",
  //     dataPoints: [
  //       { label: "Jan", y: 172 },
  //       { label: "Feb", y: 189 },
  //       { label: "Mar", y: 201 },
  //       { label: "Apr", y: 240 },
  //       { label: "May", y: 166 },
  //       { label: "Jun", y: 196 },
  //       { label: "Jul", y: 218 },
  //       { label: "Aug", y: 167 },
  //       { label: "Sep", y: 175 },
  //       { label: "Oct", y: 152 },
  //       { label: "Nov", y: 156 },
  //       { label: "Dec", y: 164 }
  //     ]
  //   }]
  // }
}

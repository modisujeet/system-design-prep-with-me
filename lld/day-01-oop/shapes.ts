export interface Shape {
    area(): number;
}

export class Square implements Shape {
    private side : number;
    constructor(side: number) {
        if( side<= 0 ) throw new Error('Side must be positive number');
        this.side= side;
    }

    area(): number {
        return this.side * this.side;
    }
}


export class Circle implements Shape {
    private radius  : number;
    constructor(radius: number){
        if(radius <=0) throw new Error ("radius must be a greater then zero");

        this.radius= radius
    }

    area(): number{
        return Math.PI * this.radius * this.radius;
    }
}

export class Rectangle implements Shape  {
    private width: number;
    private length: number;
    constructor(length:number,width: number){
        if (length <= 0 && width<= 0)  throw new Error("length and width must be positive");
        this.length = length;
        this.width= width;
    }

    area():number{
        return this.length * this.width;
    }
}

const shapes: Shape[] = [new Circle(7), new Square(5), new Rectangle(10, 4)];

shapes.forEach(shape => console.log(shape.area()));



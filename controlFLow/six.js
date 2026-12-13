/// forEach does return value
const coding =['js','ruby','java', 'python','swift'];
const values=coding.forEach((item)=>{
    console.log(item);
})
console.log(values);
// o/p->js
// ruby
// java
// python
// swift
// undefined


//// filter= it does  return the values

const myNums=[1,2,3,6,5,4,9,8,7,10];
const newNUms=myNums.filter((num)=>num>5);

console.log(newNUms);//[ 6, 9, 8, 7, 10 ]


const books = [
    {
        title: 'Book One',
        genre: 'Fiction',
        publish: 1981,
        edition: 2004
    },
    {
        title: 'Book Two',
        genre: 'Non-Fiction',
        publish: 1992,
        edition: 2008
    },
    {
        title: 'Book Three',
        genre: 'History',
        publish: 1999,
        edition: 2007
    },
    {
        title: 'Book Four',
        genre: 'Non-Fiction',
        publish: 1989,
        edition: 2010
    },
    {
        title: 'Book Five',
        genre: 'Science',
        publish: 2009,
        edition: 2014
    },
    {
        title: 'Book Six',
        genre: 'Fiction',
        publish: 1987,
        edition: 2010
    },
    {
        title: 'Book Seven',
        genre: 'History',
        publish: 1986,
        edition: 2005
    },
    {
        title: 'Book Eight',
        genre: 'Science',
        publish: 2015,
        edition: 2019
    },
    {
        title: 'Book Nine',
        genre: 'Fiction',
        publish: 2001,
        edition: 2012
    },
    {
        title: 'Book Ten',
        genre: 'Technology',
        publish: 2018,
        edition: 2022
    },
    {
        title: 'Book Eleven',
        genre: 'Mystery',
        publish: 1995,
        edition: 2011
    },
    {
        title: 'Book Twelve',
        genre: 'Biography',
        publish: 2005,
        edition: 2016
    },
    {
        title: 'Book Thirteen',
        genre: 'Technology',
        publish: 2020,
        edition: 2023
    },
    {
        title: 'Book Fourteen',
        genre: 'Science',
        publish: 1998,
        edition: 2013
    },
    {
        title: 'Book Fifteen',
        genre: 'Mystery',
        publish: 2010,
        edition: 2021
    }
];



const userInterest=books.filter((bk)=> bk.genre==='Technology');
const oldUser=books.filter((bk)=>bk.publish>2000);
console.log(userInterest);



console.log(oldUser);






























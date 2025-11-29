import { createBrowserRouter } from "react-router-dom";
import Layout from "./layout/Layout";
import Section from "./section1/Section";
import Section2 from "./section2/Section2";
import Section3 from "./section3/Section3";
import Section4 from "./section4/Section4";
import Section5 from "./section5/Section5";
import Section6 from "./section6/Section6";
import Header from "./header/Header";

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: < Layout />,
        children: [
               {
                path: "product",
                element:  <Section2/>
            },
            {
                path: "blog",
                element: <Section3 />
            },
            {
                  path: "catalog",
                  element: <Section4 />
            },
            {
                  path: "help",
                  element: <Section5/>
            },
                 {
                  path: "authors",
                  element: <Section6/>
            }
          
        ]
    }
]);

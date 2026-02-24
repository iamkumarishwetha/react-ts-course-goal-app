// without destructuring
// export default function CourseGoal(props:{ 
//     title:string;
//     description:string;
// }) {
//     return (
//         <article>
//             <div>
//                 <h2>{props.title}</h2>
//                 <p>{props.description}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

//import type { ReactNode } from "react";

//with destrucring
// export default function CourseGoal({title,description}:{ 
//     title:string;
//     description:string;
// }) {
//     return (
//         <article>
//             <div>
//                 <h2>{title}</h2>
//                 <p>{description}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

//custom type

// interface CourseGoalProps {
//     title:string;
//     children:ReactNode;
// }


// export default function CourseGoal({title,children}:CourseGoalProps) {
//     return (
//         <article>
//             <div>
//                 <h2>{title}</h2>
//                 <p>{children}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

import {type PropsWithChildren} from "react";

// type CourseGoalProps = PropsWithChildren<{title:string}>;
// export default function CourseGoal({title,children}:CourseGoalProps) {
//     return (
//         <article>
//             <div>
//                 <h2>{title}</h2>
//                 <p>{children}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

// const CourseGoal = ({title, children} : CourseGoalProps) => {
//     return (
//         <article>
//             <div>
//                 <h2>{title}</h2>
//                 <p>{children}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

// export default CourseGoal;

// const CourseGoal:FC <CourseGoalProps> = ({title, children}) => {
//     return (
//         <article>
//             <div>
//                 <h2>{title}</h2>
//                 <p>{children}</p>
//             </div>
//             <button>Delete</button>
//         </article>
//     );
// }

// export default CourseGoal;


// import { type PropsWithChildren } from 'react';

// interface CourseGoalProps {
//   title: string;
//   children: ReactNode
// }

type CourseGoalProps = PropsWithChildren<{
  id: number;
  title: string;
  onDelete: (id: number) => void;
}>;

export default function CourseGoal({
  title,
  id,
  children,
  onDelete,
}: CourseGoalProps) {
  return (
    <article>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <button onClick={() => onDelete(id)}>Delete</button>
    </article>
  );
}

// const CourseGoal: FC<CourseGoalProps> = ({ title, children }) => {
//   return (
//     <article>
//       <div>
//         <h2>{title}</h2>
//         {children}
//       </div>
//       <button>Delete</button>
//     </article>
//   );
// };

// export default CourseGoal;
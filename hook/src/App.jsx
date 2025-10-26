import { useState } from "react";
import { usePostTitle } from "./hooks/useFetch";
import {
  RecoilRoot,
  useRecoilState,
  useRecoilValue,
  useSetRecoilState,
} from "recoil";
import {
  finalCount,
  jobAtom,
  messageAtom,
  networkAtom,
  notificationAtom,
} from "./atoms";
//custom hook
function useCounter() {
  const [count, setCount] = useState(0);
  function increaseCount() {
    setCount(count + 1);
  }
  return {
    count: count,
    increaseCount: increaseCount,
  };
}

function App() {
  const { count, increaseCount } = useCounter();
  const postRes = usePostTitle();
  return (
    <>
      <div style={{ color: "gray" }}>
        <button onClick={increaseCount}>increse {count}</button>
      </div>
      <div style={{ color: "gray" }}>{postRes}</div>

      <RecoilRoot>
        <h1 style={{ color: "white" }}>Here i am learning recoil deep dive</h1>
        <MainApp></MainApp>
      </RecoilRoot>
    </>
  );
}

function MainApp() {
  const networkCount = useRecoilValue(networkAtom);
  const jobCount = useRecoilValue(jobAtom);
  const messageCount = useRecoilValue(messageAtom);
  const notificationCount = useRecoilValue(notificationAtom);
  const totalFinalCount = useRecoilValue(finalCount);
  return (
    <>
      <button>Home</button>
      <button>My Network ({networkCount >= 100 ? "99+" : networkCount})</button>
      <button>Jobs({jobCount})</button>
      <button>Messages({messageCount})</button>
      <button>Notification({notificationCount})</button>
      <button>me({totalFinalCount})</button>
    </>
  );
}

export default App;

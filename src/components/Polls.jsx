import { onValue, ref } from "firebase/database";
import { useEffect, useState } from "react";
import { db } from "../firebase";

const Polls = () => {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    const unsubscribe = onValue(ref(db, "polls"), (snapshot) => {
      const data = snapshot.val();
      const pollKeys = Object.keys(data);

      const tranformedData = pollKeys.map((pollKey) => {
        const optionKeys = Object.keys(data[pollKey].options);

        return {
          title: data[pollKey].title,
          id: pollKey,
          options: optionKeys.map((option) => {
            return {
              value: data[pollKey].options[option].value,
              vote: data[pollKey].options[option].vote,
            };
          }),
        };
      });

      setPolls(tranformedData);
    });

    return () => {
      unsubscribe();
    }

  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      Polls
      {polls.map((poll) => (
        <div
          key={poll.id}
          style={{
            backgroundColor: "lavender",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <p>{poll.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Polls;

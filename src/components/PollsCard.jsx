import PollResult from './PollResult';
import PollVotingOptions from './PollVotingOptions';
import './PollsCard.css';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote }) => {
  return (
    <div className="polls-card">
      <p>{poll.title}</p>

      <PollResult poll={poll} />

      <PollVotingOptions
        poll={poll}
        alreadyVotedPolls={alreadyVotedPolls}
        onChangeVote={onChangeVote}
      />
    </div>
  );
};

export default PollsCard;
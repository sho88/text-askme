import Image from "next/image";
import InputField from "../input/InputField";

interface DashboardSearchProps {
  whenInput: (input: string) => void;
}

// export const DashboardSearch = ({ whenInput = () => {} } = {}) => {
export const DashboardSearch: React.FC<DashboardSearchProps> = ({ whenInput }) => {
  return (
    <div className="dashboard-message">
      <div className="dashboard-search-container">
        <button className="dashboard-message-attatch-button">
          <Image src="/images/fn-search3.png" alt="" height="25" width="25" />
        </button>

        <InputField whenInput={whenInput} />
      </div>
    </div>
  );
};
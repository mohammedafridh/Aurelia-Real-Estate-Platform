import FullScreenLoader from "@/components/FullScreenLoader"

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return <FullScreenLoader isLoading={isLoading} />;
};
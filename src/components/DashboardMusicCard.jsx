export default function DashboardMusicCard() {
  const [musics, setMusics] = useState([]);

  const fetchMusics = () => {
    HttpClient.get("/musics", {}, true)
    .then((data) => {
      setMusics(data.data.musics)
    })
    .catch();
  };

  useEffect(()=> {
    fetchMusic();
  }, []);

  return (
    
  )
}
#include <iostream>
#include <queue>
#include <vector>

const int BRAK = 0;
const int G = 1;
const int S = 2;
const int P = 3;
const int NIESKONCZONOSC = 1000000000;

int typNaLiczbe(char t) {
    if (t == 'G') return G;
    if (t == 'S') return S;
    return P;
}

struct Korytarz {
    int doStrefy;
    int czas;
    int typ;
};

struct Stan {
    int koszt;
    int strefa;
    int typ;
};

struct PorownajPoKoszcie {
    bool operator()(const Stan& a, const Stan& b) const {
        return a.koszt > b.koszt;
    }
};

auto wczytajGraf(int n, int m) {
    auto graf = std::vector<std::vector<Korytarz>>(n);

    for (int i = 0; i < m; i++) {
        int u, v, w;
        char t;
        std::cin >> u >> v >> w >> t;

        Korytarz k{};
        k.doStrefy = v;
        k.czas = w;
        k.typ = typNaLiczbe(t);
        graf[u].push_back(k);
    }

    return graf;
}

void dijkstra(const auto& graf, int start, auto& dist, auto& poprzedniaStrefa, auto& poprzedniTyp) {
    auto kolejka = std::priority_queue<Stan, std::vector<Stan>, PorownajPoKoszcie>();
    dist[start][BRAK] = 0;
    kolejka.push({.koszt = 0, .strefa = start, .typ = BRAK});

    while (!kolejka.empty()) {
        auto obecny = kolejka.top();
        kolejka.pop();

        if (obecny.koszt > dist[obecny.strefa][obecny.typ]) continue;

        for (auto k : graf[obecny.strefa]) {
            if (obecny.typ == G && k.typ == P) continue;

            auto kosztOdcinka = (obecny.typ == k.typ) ? (k.czas * 4 + 4) / 5 : k.czas;
            auto nowyKoszt = obecny.koszt + kosztOdcinka;

            if (nowyKoszt < dist[k.doStrefy][k.typ]) {
                dist[k.doStrefy][k.typ] = nowyKoszt;
                poprzedniaStrefa[k.doStrefy][k.typ] = obecny.strefa;
                poprzedniTyp[k.doStrefy][k.typ] = obecny.typ;
                kolejka.push({nowyKoszt, k.doStrefy, k.typ});
            }
        }
    }
}

auto odtworzTrase(int start, int koniec, int najlepszyTyp, const auto& poprzedniaStrefa, const auto& poprzedniTyp) {
    auto trasa = std::vector<int>();
    auto strefa = koniec;
    auto typ = najlepszyTyp;
    trasa.push_back(strefa);

    while (!(strefa == start && typ == BRAK)) {
        auto poprzStrefa = poprzedniaStrefa[strefa][typ];
        auto poprzTyp = poprzedniTyp[strefa][typ];
        strefa = poprzStrefa;
        typ = poprzTyp;
        trasa.push_back(strefa);
    }

    return trasa;
}

int main() {
    int n, m, start, koniec;
    std::cin >> n >> m >> start >> koniec;

    auto graf = wczytajGraf(n, m);

    auto dist = std::vector(n, std::vector(4, NIESKONCZONOSC));
    auto poprzedniaStrefa = std::vector(n, std::vector(4, -1));
    auto poprzedniTyp = std::vector(n, std::vector(4, -1));

    dijkstra(graf, start, dist, poprzedniaStrefa, poprzedniTyp);

    auto najlepszyKoszt = NIESKONCZONOSC;
    auto najlepszyTyp = -1;
    for (int t = 0; t < 4; t++) {
        if (dist[koniec][t] < najlepszyKoszt) {
            najlepszyKoszt = dist[koniec][t];
            najlepszyTyp = t;
        }
    }

    if (najlepszyKoszt == NIESKONCZONOSC) {
        std::cout << "TRASA NIEMOŻLIWA" << std::endl;
        return 0;
    }

    auto trasa = odtworzTrase(start, koniec, najlepszyTyp, poprzedniaStrefa, poprzedniTyp);

    std::cout << "Minimalny czas: " << najlepszyKoszt << " s" << std::endl;

    std::cout << "Trasa: ";
    for (int i = (int)trasa.size() - 1; i >= 0; i--) {
        std::cout << trasa[i];
        if (i > 0) std::cout << " -> ";
    }
    std::cout << std::endl;

    return 0;
}

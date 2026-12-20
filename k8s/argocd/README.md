# Argo CD GitOps Setup (`argocd` namespace)

Deploys a lightweight, single-node **Argo CD** instance via Helm at **https://argocd.muiruri.top** without touching `ruirutitans`, `portfolio`, or `monitoring`.

## 1. Cloudflare DNS
In Cloudflare for `muiruri.top`, add:
- **Type:** `A` | **Name:** `argocd` | **Content:** `162.35.31.126` | **Proxy:** Proxied

## 2. Create Namespace & TLS Secret on `vps3730122`
```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
cd /root/portfolio && git pull

kubectl apply -f /root/portfolio/k8s/argocd/namespace.yaml

# Reuse your *.muiruri.top Cloudflare Origin Certificate as argocd-server-tls
kubectl get secret portfolio-tls-cert -n portfolio -o yaml \
  | sed 's/name: portfolio-tls-cert/name: argocd-server-tls/' \
  | grep -vE '^\s*(uid|resourceVersion|creationTimestamp|namespace):' \
  | kubectl apply -n argocd -f -
```

## 3. Install Argo CD via Helm
```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml

helm repo add argo https://argoproj.github.io/argo-helm
helm repo update

helm upgrade --install argocd argo/argo-cd \
  -n argocd \
  -f /root/portfolio/k8s/argocd/values-argocd.yaml

kubectl get pods,ingress -n argocd
```

## 4. Get the Initial Admin Password
```bash
kubectl get secret argocd-initial-admin-secret -n argocd \
  -o jsonpath='{.data.password}' | base64 -d && echo
```
Open **https://argocd.muiruri.top** and log in with:
- **Username:** `admin`
- **Password:** output from the command above *(change it under User Info → Update Password)*

## 5. Register the `portfolio` Application in Argo CD
```bash
kubectl apply -f /root/portfolio/k8s/argocd/app-portfolio.yaml
```
*(If your `portfolio` GitHub repo is private, add a Read-Only GitHub PAT under Argo CD → **Settings → Repositories → Connect Repo** first.)*

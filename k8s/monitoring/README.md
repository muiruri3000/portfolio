# Kubernetes Observability Stack (`monitoring` namespace)

Deploys **Prometheus**, **Blackbox Exporter**, **Node Exporter**, **kube-state-metrics**, and **Grafana** via Helm to monitor both `ruirutitans.com` and `muiruri.top` without touching existing workloads.

## 1. Cloudflare DNS
In Cloudflare for `muiruri.top`, add:
- **Type:** `A` | **Name:** `grafana` | **Content:** `162.35.31.126` | **Proxy:** Proxied

## 2. Install Helm on `vps3730122` (if not installed)
```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
which helm || curl -fsSL https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash
```

## 3. Create Namespace & Secrets
```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
kubectl apply -f /root/portfolio/k8s/monitoring/namespace.yaml

# Reuse your *.muiruri.top Cloudflare Origin Certificate as monitoring-tls-cert
# (If portfolio-tls-cert was not created with *.muiruri.top, create a cert for grafana.muiruri.top instead)
kubectl get secret portfolio-tls-cert -n portfolio -o yaml \
  | sed 's/name: portfolio-tls-cert/name: monitoring-tls-cert/' \
  | grep -vE '^\s*(uid|resourceVersion|creationTimestamp|namespace):' \
  | kubectl apply -n monitoring -f -

# Grafana admin credentials (change the password!)
kubectl create secret generic grafana-admin-secret -n monitoring \
  --from-literal=admin-user='admin' \
  --from-literal=admin-password='CHANGE_ME_STRONG_PASSWORD'

# Grafana SMTP config for email alerts (example: Gmail with a 16-char App Password)
kubectl create secret generic grafana-smtp-secret -n monitoring \
  --from-literal=GF_SMTP_ENABLED='true' \
  --from-literal=GF_SMTP_HOST='smtp.gmail.com:587' \
  --from-literal=GF_SMTP_USER='your-email@gmail.com' \
  --from-literal=GF_SMTP_PASSWORD='your-16-char-app-password' \
  --from-literal=GF_SMTP_FROM_ADDRESS='your-email@gmail.com' \
  --from-literal=GF_SMTP_FROM_NAME='Muiruri K8s Alerts'
```

## 4. Install Prometheus + Grafana + Blackbox Exporter via Helm
```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml

helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

helm upgrade --install kube-prometheus-stack prometheus-community/kube-prometheus-stack \
  -n monitoring \
  -f /root/portfolio/k8s/monitoring/values-kube-prometheus-stack.yaml

helm upgrade --install prometheus-blackbox-exporter prometheus-community/prometheus-blackbox-exporter \
  -n monitoring \
  -f /root/portfolio/k8s/monitoring/values-blackbox-exporter.yaml
```

## 5. Apply Blackbox Probes & Traefik ServiceMonitor
```bash
kubectl apply -f /root/portfolio/k8s/monitoring/probes.yaml
kubectl apply -f /root/portfolio/k8s/monitoring/traefik-servicemonitor.yaml
```

## 6. Verify
```bash
kubectl get pods,pvc,ingress -n monitoring
```
Open **https://grafana.muiruri.top**, log in with `admin` + your password, and:
1. **Import Blackbox Dashboard:** Dashboards → New → Import → ID **`7587`** (or **`13659`**) → select Prometheus datasource.
2. **Test Email Alerting:** Alerting → Contact points → Edit default **Email** contact point → add your recipient email → click **Test**.
3. **Add Site Down Alert Rule:** Alerting → Alert rules → New alert rule:
   - Query: `probe_success == 0`
   - Pending period: `1m`
   - Contact point: your Email contact point.
